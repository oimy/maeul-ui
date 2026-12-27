import bakeryWebsiteImage from '@assets/artworks/bakery-website.jpg';
import colorShapesImage from '@assets/artworks/color-shapes.jpg';
import kettleAndPearsImage from '@assets/artworks/kettle-and-pears.jpg';
import mistyMountainsImage from '@assets/artworks/misty-mountains.jpg';
import potteryStudioImage from '@assets/artworks/pottery-studio.jpg';
import rooftopConcertImage from '@assets/artworks/rooftop-concert.jpg';
import sunsetSeaImage from '@assets/artworks/sunset-sea.jpg';
import teaTinsImage from '@assets/artworks/tea-tins.jpg';
import whaleEveningImage from '@assets/artworks/whale-evening.jpg';
import wheatFieldImage from '@assets/artworks/wheat-field.jpg';
import { lg } from '@css/container';
import { FIELDS, type Field } from './fields';

export interface Artwork {
    id: string;
    title: string;
    artistName: string;
    field: Field;
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
    tiltDegrees: number;
    placementClassName: string;
    /** lg부터 분야 소개를 그림 옆 빈자리에 놓습니다. */
    notePlacementClassName: string;
    description: string;
    charityMessage: string;
}

interface GalleryScene {
    name: string;
    artworks: Artwork[];
}

export const GALLERY_SCENES: GalleryScene[] = [
    {
        name: '유화와 수채화',
        artworks: [
            {
                id: 'sunset-sea',
                title: '돌아오는 배',
                artistName: '윤서진',
                field: FIELDS.oil,
                image: sunsetSeaImage,
                imageWidth: 1200,
                imageHeight: 860,
                imageAlt: '노을이 비치는 바다 위에 돛단배가 떠 있는 그림',
                tiltDegrees: -1.5,
                placementClassName: lg('w-[min(50vw,74svh,55rem)] mt-[25svh]'),
                notePlacementClassName: lg('left-0 bottom-full mb-[2svh]'),
                description:
                    '해가 수평선에 닿기 직전, 마지막으로 들어오는 배를 그렸습니다. 물결에 부서지는 빛은 나이프로 두껍게 얹어 가까이서 보면 물감의 결이 그대로 보입니다.',
                charityMessage: '판매액 일부가 [23명 작가]의 [물감 비용]으로 전달되었습니다.',
            },
            {
                id: 'misty-mountains',
                title: '첫 산행',
                artistName: '이수현',
                field: FIELDS.watercolor,
                image: mistyMountainsImage,
                imageWidth: 900,
                imageHeight: 1240,
                imageAlt: '안개 낀 산줄기 위로 붉은 해가 뜬 그림',
                tiltDegrees: 2,
                placementClassName: lg('w-[min(38vw,55svh,36rem)] mt-[6svh]'),
                notePlacementClassName: lg('right-full top-[-2svh] mr-[2vw] text-right'),
                description:
                    '새벽 산에 처음 올라 만난 풍경입니다. 물을 많이 머금은 붓으로 먼 산부터 한 겹씩 말려 가며 쌓아 안개의 깊이를 표현했습니다.',
                charityMessage: '판매액 일부로 [어린이 17명]이 [첫 수채화 수업]을 들었습니다.',
            },
        ],
    },
    {
        name: '아크릴과 드로잉',
        artworks: [
            {
                id: 'color-shapes',
                title: '일요일 오후',
                artistName: '정다온',
                field: FIELDS.acrylic,
                image: colorShapesImage,
                imageWidth: 960,
                imageHeight: 1200,
                imageAlt: '주황, 분홍, 청록 도형이 겹쳐진 추상화',
                tiltDegrees: -2,
                placementClassName: lg('w-[min(38vw,60svh,38rem)] mt-[12svh]'),
                notePlacementClassName: lg('left-full top-[-3svh] ml-[2vw]'),
                description:
                    '아무 약속도 없는 일요일의 기분을 색과 도형으로 옮겼습니다. 겹쳐진 면 사이로 먼저 칠한 색이 조금씩 비쳐 보입니다.',
                charityMessage: '판매액 일부가 작업실이 없는 [작가 9명]의 [한 달 대관료]로 쓰였습니다.',
            },
            {
                id: 'kettle-and-pears',
                title: '식탁 위의 오후',
                artistName: '강이레',
                field: FIELDS.drawing,
                image: kettleAndPearsImage,
                imageWidth: 1240,
                imageHeight: 900,
                imageAlt: '주전자와 배 두 개를 빗금으로 그린 드로잉',
                tiltDegrees: 1.5,
                placementClassName: lg('w-[min(51vw,84svh,58rem)] mt-[20svh]'),
                notePlacementClassName: lg('right-0 bottom-full mb-[2svh] text-right'),
                description:
                    '저녁을 준비하다 말고 식탁 위를 그렸습니다. 문지르지 않고 펜 선을 겹쳐 긋기만 해서 그림자의 짙고 옅음을 만들었습니다.',
                charityMessage: '판매액 일부로 [동네 드로잉 모임 12곳]에 [스케치북]을 보냈습니다.',
            },
        ],
    },
    {
        name: '파스텔과 일러스트',
        artworks: [
            {
                id: 'wheat-field',
                title: '밀밭 사잇길',
                artistName: '한유나',
                field: FIELDS.pastel,
                image: wheatFieldImage,
                imageWidth: 1300,
                imageHeight: 820,
                imageAlt: '노란 밀밭 사이로 좁은 길이 이어지는 그림',
                tiltDegrees: 1,
                placementClassName: lg('w-[min(52vw,98svh,65rem)] mt-[20svh]'),
                notePlacementClassName: lg('left-0 bottom-full mb-[2svh]'),
                description:
                    '어릴 적 할머니 댁으로 걸어가던 길입니다. 손끝으로 문지른 하늘과 짧게 끊어 찍은 밀 이삭이 서로 다른 바람의 속도를 보여 줍니다.',
                charityMessage: '판매액 일부가 [31명 어르신]의 [파스텔 교실 재료비]로 전달되었습니다.',
            },
            {
                id: 'whale-evening',
                title: '고래가 지나간 저녁',
                artistName: '서보람',
                field: FIELDS.illustration,
                image: whaleEveningImage,
                imageWidth: 1000,
                imageHeight: 1240,
                imageAlt: '노을 진 마을 위를 커다란 고래가 헤엄치는 일러스트',
                tiltDegrees: -2,
                placementClassName: lg('w-[min(38vw,60svh,38rem)] mt-[10svh]'),
                notePlacementClassName: lg('right-full top-[-3svh] mr-[2vw] text-right'),
                description:
                    '퇴근길 하늘에 뜬 구름이 고래처럼 보였던 날의 기억입니다. 언덕 위 아이와 고양이만 고래를 알아보고 손을 흔듭니다.',
                charityMessage: '판매액 일부로 [작은 도서관 6곳]에 [그림책 140권]을 보냈습니다.',
            },
        ],
    },
    {
        name: '포스터와 브랜딩',
        artworks: [
            {
                id: 'rooftop-concert',
                title: '여름밤 옥상 음악회',
                artistName: '문가온',
                field: FIELDS.poster,
                image: rooftopConcertImage,
                imageWidth: 960,
                imageHeight: 1300,
                imageAlt: '노을 위로 오선과 음표가 물결치는 음악회 포스터',
                tiltDegrees: -1.5,
                placementClassName: lg('w-[min(37vw,55svh,36rem)] mt-[12svh]'),
                notePlacementClassName: lg('left-full top-[-7svh] ml-[2vw]'),
                description:
                    '주민들이 직접 여는 옥상 음악회의 포스터입니다. 오선을 저녁 바람처럼 흔들어, 악보를 읽지 못해도 노래가 들리는 듯한 화면을 만들었습니다.',
                charityMessage: '판매액 일부가 [거리 음악가 14명]의 [공연비]로 전달되었습니다.',
            },
            {
                id: 'pottery-studio',
                title: '물레와 달',
                artistName: '임하늘',
                field: FIELDS.branding,
                image: potteryStudioImage,
                imageWidth: 1240,
                imageHeight: 900,
                imageAlt: '그릇과 달 모양 로고를 명함, 무늬, 쇼핑백에 적용한 브랜딩',
                tiltDegrees: 1.5,
                placementClassName: lg('w-[min(52vw,86svh,58rem)] mt-[18svh]'),
                notePlacementClassName: lg('right-0 bottom-full mb-[2svh] text-right'),
                description:
                    '그릇을 빚는 작은 공방의 로고와 명함, 쇼핑백입니다. 물레 위에서 흔들리는 흙의 선과 가마 위로 뜬 달을 하나의 표시로 묶었습니다.',
                charityMessage: '판매액 일부로 [1인 공방 8곳]이 [새 간판]을 달았습니다.',
            },
        ],
    },
    {
        name: '웹과 패키지',
        artworks: [
            {
                id: 'bakery-website',
                title: '볕드는 오븐',
                artistName: '조은결',
                field: FIELDS.web,
                image: bakeryWebsiteImage,
                imageWidth: 1300,
                imageHeight: 880,
                imageAlt: '갈색 빵 그림과 큰 제목이 있는 동네 빵집 홈페이지 첫 화면',
                tiltDegrees: -1,
                placementClassName: lg('w-[min(52vw,94svh,62rem)] mt-[20svh]'),
                notePlacementClassName: lg('left-0 bottom-full mb-[2svh]'),
                description:
                    '문 여는 시간과 오늘 구운 빵을 가장 먼저 보여 주는 동네 빵집 홈페이지입니다. 갓 구운 빵의 색을 화면 전체에 썼습니다.',
                charityMessage: '판매액 일부로 [동네 가게 11곳]의 [첫 홈페이지]를 무료로 만들었습니다.',
            },
            {
                id: 'tea-tins',
                title: '차 마시는 계절',
                artistName: '배시우',
                field: FIELDS.packaging,
                image: teaTinsImage,
                imageWidth: 1000,
                imageHeight: 1000,
                imageAlt: '잎, 동그라미, 물결무늬가 그려진 차 깡통 세 개',
                tiltDegrees: 2,
                placementClassName: lg('w-[min(38vw,67svh,43rem)] mt-[15svh]'),
                notePlacementClassName: lg('right-full top-[-7svh] mr-[2vw] text-right'),
                description:
                    '쑥, 귤피, 메밀의 생김새를 무늬로 바꾼 차 깡통입니다. 다 마신 뒤에는 붓통이나 화분으로 다시 쓸 수 있도록 라벨을 작게 붙였습니다.',
                charityMessage: '판매액 일부가 [19명 디자이너]의 [시제품 제작비]로 전달되었습니다.',
            },
        ],
    },
];
