import { CircleAlert } from 'lucide-react';
import { useId } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type { WarehousePlan } from './warehouse';
import {
    findPalletAt,
    formatMinute,
    formatPlace,
    listInboundCargos,
    listPlaces,
    parseMinute,
    type ForkliftTask,
    type PalletSource,
} from './work-schedule';

interface ForkliftTaskFormProps {
    plan: WarehousePlan;
    minute: number;
    onAdd: (task: Omit<ForkliftTask, 'id'>) => void;
}

/** 고르는 칸의 값은 글자만 담을 수 있어, 팔레트와 자리를 열쇠로 바꿔 둡니다. */
interface ForkliftTaskInputs {
    startTime: string;
    sourceKey: string;
    rackId: string;
    placeKey: string;
}

const getInboundKey = (productName: string) => `inbound-${productName}`;
const getStoredKey = (palletId: number) => `stored-${palletId}`;

export default function ForkliftTaskForm({ plan, minute, onAdd }: ForkliftTaskFormProps) {
    const formId = useId();
    const { racks, carriedPallet, forkliftTasks } = plan;
    const inboundCargos = listInboundCargos(plan);
    const places = listPlaces(racks);
    const storedPallets = racks.flatMap(({ id: rackId, pallets }) =>
        pallets.map((pallet) => ({ ...pallet, placeName: formatPlace({ ...pallet, rackId }) })),
    );
    const {
        control,
        register,
        handleSubmit,
        setError,
        setValue,
        formState: { errors },
    } = useForm<ForkliftTaskInputs>({
        defaultValues: {
            startTime: formatMinute(minute),
            sourceKey: getInboundKey(inboundCargos[0].productName),
            rackId: '',
            placeKey: '',
        },
    });

    const isReserved = (placeName: string) =>
        forkliftTasks.some(({ destination }) => formatPlace(destination) === placeName);
    const isOpen = (place: (typeof places)[number]) => !findPalletAt(racks, place) && !isReserved(formatPlace(place));
    const firstOpenPlace = places.find(isOpen) ?? places[0];
    const chosen = useWatch({ control });
    // 고른 랙이 지워졌거나 아직 고르지 않았으면, 빈칸이 있는 첫 랙을 보여 줍니다.
    const chosenRack =
        racks.find(({ id }) => String(id) === chosen.rackId) ?? racks.find(({ id }) => id === firstOpenPlace.rackId);
    const rackPlaces = places.filter(({ rackId }) => rackId === chosenRack?.id);
    const defaultPlace = rackPlaces.find(isOpen) ?? rackPlaces[0];
    const chosenPlace = rackPlaces.find((place) => formatPlace(place) === chosen.placeKey) ?? defaultPlace;

    const findSource = (sourceKey: string): PalletSource | null => {
        const cargo = inboundCargos.find(({ productName }) => getInboundKey(productName) === sourceKey);
        if (cargo) return { kind: 'inbound', cargo };
        const pallet = [...storedPallets, ...(carriedPallet ? [carriedPallet] : [])].find(
            ({ id }) => getStoredKey(id) === sourceKey,
        );
        return pallet ? { kind: 'stored', palletId: pallet.id } : null;
    };

    const addTask = ({ startTime, sourceKey }: ForkliftTaskInputs) => {
        const source = findSource(sourceKey);
        if (!source) {
            setError('sourceKey', { message: '고른 팔레트가 없어졌습니다. 다시 골라 주세요.' });
            return;
        }
        onAdd({ startMinute: parseMinute(startTime) ?? minute, source, destination: chosenPlace });
        // 이어서 만들 때 방금 고른 칸 대신 다음 빈칸을 제안합니다.
        setValue('placeKey', '');
    };
    const message = errors.startTime?.message ?? errors.sourceKey?.message;

    return (
        <form className="mt-2 p-3 rounded-xl bg-[#f1f5fa]" noValidate onSubmit={handleSubmit(addTask)}>
            <label className="block text-sm font-semibold" htmlFor={`${formId}-source`}>
                옮길 팔레트
            </label>
            <select
                id={`${formId}-source`}
                className="mt-1 w-full h-12 px-2 rounded-xl border border-[#b4c3d4] text-base bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                aria-describedby={errors.sourceKey ? `${formId}-error` : undefined}
                {...register('sourceKey')}
            >
                <optgroup label="문에서 새로 들여오기">
                    {inboundCargos.map(({ productName, quantity }) => (
                        <option key={productName} value={getInboundKey(productName)}>
                            {productName} {quantity}개
                        </option>
                    ))}
                </optgroup>
                {(storedPallets.length > 0 || carriedPallet) && (
                    <optgroup label="창고에 있는 팔레트">
                        {carriedPallet && (
                            <option value={getStoredKey(carriedPallet.id)}>
                                {carriedPallet.id}번 {carriedPallet.productName} · 지게차에 실림
                            </option>
                        )}
                        {storedPallets.map(({ id, productName, placeName }) => (
                            <option key={id} value={getStoredKey(id)}>
                                {id}번 {productName} · {placeName}
                            </option>
                        ))}
                    </optgroup>
                )}
            </select>
            <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="min-w-0">
                    <label className="block text-sm font-semibold" htmlFor={`${formId}-rack`}>
                        놓을 랙
                    </label>
                    <select
                        id={`${formId}-rack`}
                        className="mt-1 w-full h-12 px-2 rounded-xl border border-[#b4c3d4] text-base bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                        {...register('rackId')}
                        value={chosenRack?.id}
                    >
                        {racks.map(({ id }) => (
                            <option key={id} value={id}>
                                랙 {id}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="min-w-0">
                    <label className="block text-sm font-semibold" htmlFor={`${formId}-time`}>
                        시작 시각
                    </label>
                    <input
                        id={`${formId}-time`}
                        className="mt-1 w-full min-w-0 h-12 px-2 rounded-xl border border-[#b4c3d4] text-base tabular-nums bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                        type="time"
                        aria-invalid={errors.startTime ? true : undefined}
                        aria-describedby={errors.startTime ? `${formId}-error` : undefined}
                        {...register('startTime', {
                            validate: (time) => parseMinute(time) !== null || '시작 시각을 골라 주세요.',
                        })}
                    />
                </div>
            </div>
            <label className="mt-2 block text-sm font-semibold" htmlFor={`${formId}-place`}>
                놓을 칸
            </label>
            <select
                id={`${formId}-place`}
                className="mt-1 w-full h-12 px-2 rounded-xl border border-[#b4c3d4] text-base bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                {...register('placeKey')}
                value={formatPlace(chosenPlace)}
            >
                {rackPlaces.map((place) => {
                    const placeName = formatPlace(place);
                    const occupancy = findPalletAt(racks, place) ? '팔레트 있음' : '비어 있음';
                    return (
                        <option key={placeName} value={placeName}>
                            {place.level + 1}단 {place.slot + 1}번 칸 ·{' '}
                            {isReserved(placeName) ? '다른 계획 있음' : occupancy}
                        </option>
                    );
                })}
            </select>
            <p className="mt-1 text-sm leading-relaxed text-[#4a5a6c] break-keep">
                놓을 칸에 다른 팔레트가 있으면 비워질 때까지 기다립니다.
            </p>
            {message && (
                <p
                    id={`${formId}-error`}
                    className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-[#a02823]"
                    role="alert"
                >
                    <CircleAlert className="shrink-0 mt-1 size-4" aria-hidden="true" />
                    {message}
                </p>
            )}
            <button
                className="mt-3 w-full h-11 rounded-xl text-base font-semibold bg-[#cfe0f6] cursor-pointer transition-colors hover:bg-[#bcd3f0] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                type="submit"
            >
                지게차 계획 추가
            </button>
        </form>
    );
}
