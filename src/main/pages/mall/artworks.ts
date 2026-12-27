import balconyCactusImage from '@assets/artworks/balcony-cactus.jpg';
import birchForestImage from '@assets/artworks/birch-forest.jpg';
import cornerBookshopImage from '@assets/artworks/corner-bookshop.jpg';
import fleaMarketImage from '@assets/artworks/flea-market.jpg';
import flowerVaseImage from '@assets/artworks/flower-vase.jpg';
import greenWindowImage from '@assets/artworks/green-window.jpg';
import honeyJarsImage from '@assets/artworks/honey-jars.jpg';
import lastBusImage from '@assets/artworks/last-bus.jpg';
import lavenderHillImage from '@assets/artworks/lavender-hill.jpg';
import moonlitPondImage from '@assets/artworks/moonlit-pond.jpg';
import nightVillageImage from '@assets/artworks/night-village.jpg';
import noonPoolImage from '@assets/artworks/noon-pool.jpg';
import oldBicycleImage from '@assets/artworks/old-bicycle.jpg';
import sleepingCatImage from '@assets/artworks/sleeping-cat.jpg';
import starlitCampImage from '@assets/artworks/starlit-camp.jpg';
import threeLemonsImage from '@assets/artworks/three-lemons.jpg';
import { GALLERY_SCENES, type Artwork as GalleryArtwork } from '@pages/art/gallery/artworks';
import { FIELDS } from '@pages/art/gallery/fields';

type ArtworkProfile = Pick<
    GalleryArtwork,
    'id' | 'title' | 'artistName' | 'field' | 'image' | 'imageWidth' | 'imageHeight' | 'imageAlt' | 'description'
>;

export interface Artwork extends ArtworkProfile {
    price: number;
    material: string;
    size: string;
    /** 원화는 한 점뿐이라 1이고, 0이면 이미 판매된 작품입니다. */
    stockCount: number;
    delivery: 'parcel' | 'download';
}

const GALLERY_ARTWORKS = GALLERY_SCENES.flatMap((scene) => scene.artworks);

/** 전시에 걸린 작품은 전시와 같은 제목과 설명을 씁니다. */
const getGalleryArtwork = (artworkId: string): ArtworkProfile => {
    const artwork = GALLERY_ARTWORKS.find(({ id }) => id === artworkId);
    if (!artwork) throw new Error(`전시에 없는 작품입니다: ${artworkId}`);
    return artwork;
};

export const ARTWORKS: Artwork[] = [
    {
        ...getGalleryArtwork('sunset-sea'),
        price: 420_000,
        material: '캔버스에 유화',
        size: '72.7 × 53cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        id: 'balcony-cactus',
        title: '베란다 식구들',
        artistName: '오지후',
        field: FIELDS.acrylic,
        image: balconyCactusImage,
        imageWidth: 960,
        imageHeight: 1200,
        imageAlt: '분홍 벽 앞 화분 세 개에 심긴 선인장을 그린 그림',
        description:
            '이사할 때마다 데리고 다닌 선인장 세 그루입니다. 햇볕이 가장 오래 머무는 오후 두 시의 벽을 넓은 붓으로 한 번에 칠했습니다.',
        price: 260_000,
        material: '캔버스에 아크릴',
        size: '40.9 × 53cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        id: 'old-bicycle',
        title: '꽃 싣고 오는 길',
        artistName: '노유진',
        field: FIELDS.drawing,
        image: oldBicycleImage,
        imageWidth: 1240,
        imageHeight: 900,
        imageAlt: '바구니에 들꽃을 담은 자전거를 펜으로 그린 드로잉',
        description:
            '아버지가 스무 해를 탄 자전거입니다. 바큇살은 자를 대지 않고 하나씩 그어, 가만히 서 있어도 조금씩 구르는 것처럼 보입니다.',
        price: 90_000,
        material: '종이에 펜',
        size: '42 × 29.7cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        id: 'last-bus',
        title: '막차를 기다리며',
        artistName: '서보람',
        field: FIELDS.illustration,
        image: lastBusImage,
        imageWidth: 1000,
        imageHeight: 1240,
        imageAlt: '비 오는 밤 정류장에 아이와 곰이 나란히 앉은 일러스트',
        description:
            '혼자 막차를 기다리던 밤에 옆자리가 비어 있지 않았으면 했습니다. 곰은 말이 없지만 버스가 올 때까지 함께 앉아 있습니다.',
        price: 38_000,
        material: '고급 용지에 디지털 인쇄',
        size: '40 × 50cm',
        stockCount: 30,
        delivery: 'parcel',
    },
    {
        ...getGalleryArtwork('misty-mountains'),
        price: 180_000,
        material: '종이에 수채',
        size: '38 × 54cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        id: 'lavender-hill',
        title: '보랏빛 언덕',
        artistName: '김소담',
        field: FIELDS.pastel,
        image: lavenderHillImage,
        imageWidth: 1300,
        imageHeight: 880,
        imageAlt: '라벤더밭 너머로 붉은 지붕 집이 보이는 풍경 그림',
        description:
            '여행 마지막 날 버스 창밖으로 지나간 언덕입니다. 이름을 묻지 못한 마을이라, 기억이 흐려지기 전에 색부터 문질러 두었습니다.',
        price: 210_000,
        material: '종이에 소프트 파스텔',
        size: '60 × 40cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        ...getGalleryArtwork('rooftop-concert'),
        price: 25_000,
        material: '포스터 용지에 인쇄',
        size: '42 × 59.4cm',
        stockCount: 50,
        delivery: 'parcel',
    },
    {
        id: 'noon-pool',
        title: '정오의 수영장',
        artistName: '정다온',
        field: FIELDS.acrylic,
        image: noonPoolImage,
        imageWidth: 1240,
        imageHeight: 900,
        imageAlt: '분홍 튜브가 떠 있는 청록색 수영장 그림',
        description:
            '아무도 뛰어들지 않은 정오의 물은 유난히 파랗습니다. 물결은 밑색이 마르기 전에 흰색을 얹어 번지듯 섞었습니다.',
        price: 310_000,
        material: '캔버스에 아크릴',
        size: '65.1 × 47.3cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        id: 'flower-vase',
        title: '식탁에 온 봄',
        artistName: '윤서진',
        field: FIELDS.oil,
        image: flowerVaseImage,
        imageWidth: 960,
        imageHeight: 1200,
        imageAlt: '파란 꽃병에 붉은색과 주황색 꽃이 가득 꽂힌 그림',
        description:
            '시장에서 남은 꽃을 한꺼번에 사 온 날입니다. 시들기 전에 끝내려고 사흘 동안 꽃부터 그리고 꽃병은 맨 나중에 그렸습니다.',
        price: 340_000,
        material: '캔버스에 유화',
        size: '45.5 × 53cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        id: 'starlit-camp',
        title: '별 보러 간 밤',
        artistName: '남도윤',
        field: FIELDS.illustration,
        image: starlitCampImage,
        imageWidth: 1240,
        imageHeight: 900,
        imageAlt: '별이 가득한 숲속에 주황색 텐트와 모닥불, 고양이가 있는 일러스트',
        description:
            '불을 끄면 별이 쏟아진다는 말을 확인하러 간 밤입니다. 고양이는 초대하지 않았는데 먼저 와 있었습니다.',
        price: 32_000,
        material: '고급 용지에 디지털 인쇄',
        size: '50 × 36cm',
        stockCount: 30,
        delivery: 'parcel',
    },
    {
        id: 'three-lemons',
        title: '레몬 세 개',
        artistName: '이수현',
        field: FIELDS.watercolor,
        image: threeLemonsImage,
        imageWidth: 1000,
        imageHeight: 960,
        imageAlt: '노란 레몬 세 개와 초록 잎을 그린 수채화',
        description:
            '입안에 침이 고이는 노랑을 찾느라 같은 레몬을 열한 번 그렸습니다. 이 그림이 열두 번째입니다.',
        price: 120_000,
        material: '종이에 수채',
        size: '30 × 29cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        ...getGalleryArtwork('bakery-website'),
        price: 890_000,
        material: '홈페이지 디자인 파일',
        size: '첫 화면 외 6개 화면',
        stockCount: 1,
        delivery: 'download',
    },
    {
        id: 'moonlit-pond',
        title: '달이 잠긴 연못',
        artistName: '한유나',
        field: FIELDS.pastel,
        image: moonlitPondImage,
        imageWidth: 960,
        imageHeight: 1200,
        imageAlt: '달빛이 비친 밤 연못에 분홍 연꽃이 핀 그림',
        description:
            '달을 올려다보는 대신 내려다본 밤입니다. 짙은 남색을 먼저 깔고 연꽃 자리만 비워 두었다가 마지막에 분홍을 올렸습니다.',
        price: 240_000,
        material: '종이에 소프트 파스텔',
        size: '40 × 50cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        ...getGalleryArtwork('pottery-studio'),
        price: 650_000,
        material: '로고와 응용 디자인 파일',
        size: '로고 3종, 응용 5종',
        stockCount: 1,
        delivery: 'download',
    },
    {
        id: 'flea-market',
        title: '골목 벼룩시장',
        artistName: '문가온',
        field: FIELDS.poster,
        image: fleaMarketImage,
        imageWidth: 960,
        imageHeight: 1300,
        imageAlt: '라디오, 컵, 전등 같은 물건이 격자로 놓인 벼룩시장 포스터',
        description:
            '느티나무 골목에서 열리는 벼룩시장의 포스터입니다. 이웃들이 실제로 내놓은 물건 여섯 가지를 한 칸씩 담았습니다.',
        price: 22_000,
        material: '포스터 용지에 인쇄',
        size: '42 × 59.4cm',
        stockCount: 50,
        delivery: 'parcel',
    },
    {
        id: 'night-village',
        title: '불 켜진 언덕 마을',
        artistName: '신재하',
        field: FIELDS.oil,
        image: nightVillageImage,
        imageWidth: 960,
        imageHeight: 1240,
        imageAlt: '달이 뜬 밤 언덕을 따라 불 켜진 집들이 모인 그림',
        description:
            '언덕 꼭대기 집에 살던 때 매일 내려다본 풍경입니다. 창문 불빛은 물감을 섞지 않고 노랑 그대로 찍었습니다.',
        price: 480_000,
        material: '캔버스에 유화',
        size: '50 × 65.1cm',
        stockCount: 0,
        delivery: 'parcel',
    },
    {
        id: 'sleeping-cat',
        title: '낮잠 시간',
        artistName: '강이레',
        field: FIELDS.drawing,
        image: sleepingCatImage,
        imageWidth: 1200,
        imageHeight: 920,
        imageAlt: '방석 위에서 몸을 말고 자는 줄무늬 고양이 드로잉',
        description:
            '깨우지 않으려고 숨을 참고 그렸습니다. 고양이가 뒤척이기 전까지 걸린 시간은 사십 분, 다시 그은 선은 없습니다.',
        price: 75_000,
        material: '종이에 펜',
        size: '35 × 27cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        ...getGalleryArtwork('tea-tins'),
        price: 45_000,
        material: '인쇄 철제 깡통 3개 묶음',
        size: '지름 8 × 높이 12~16cm',
        stockCount: 20,
        delivery: 'parcel',
    },
    {
        id: 'birch-forest',
        title: '자작나무 사이로',
        artistName: '최아린',
        field: FIELDS.watercolor,
        image: birchForestImage,
        imageWidth: 1240,
        imageHeight: 860,
        imageAlt: '가을 단풍 사이로 흰 자작나무가 늘어선 그림',
        description:
            '나무를 칠하지 않고 종이의 흰색을 남겨 자작나무를 그렸습니다. 뒤쪽 단풍은 물이 마르기 전에 번지게 두었습니다.',
        price: 160_000,
        material: '종이에 수채',
        size: '54 × 38cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        ...getGalleryArtwork('color-shapes'),
        price: 290_000,
        material: '캔버스에 아크릴',
        size: '53 × 65.1cm',
        stockCount: 1,
        delivery: 'parcel',
    },
    {
        id: 'green-window',
        title: '초록 창가',
        artistName: '조은결',
        field: FIELDS.web,
        image: greenWindowImage,
        imageWidth: 1300,
        imageHeight: 880,
        imageAlt: '화분 세 개와 큰 제목이 있는 식물 가게 홈페이지 첫 화면',
        description:
            '물 주는 주기로 식물을 고르는 가게 홈페이지입니다. 이름보다 돌보는 방법이 먼저 보이도록 순서를 바꿨습니다.',
        price: 780_000,
        material: '홈페이지 디자인 파일',
        size: '첫 화면 외 5개 화면',
        stockCount: 1,
        delivery: 'download',
    },
    {
        ...getGalleryArtwork('whale-evening'),
        price: 35_000,
        material: '고급 용지에 디지털 인쇄',
        size: '40 × 50cm',
        stockCount: 30,
        delivery: 'parcel',
    },
    {
        id: 'honey-jars',
        title: '벌이 다녀간 자리',
        artistName: '배시우',
        field: FIELDS.packaging,
        image: honeyJarsImage,
        imageWidth: 1000,
        imageHeight: 1000,
        imageAlt: '벌집 모양 라벨을 붙인 꿀병 세 개',
        description:
            '꿀을 딴 꽃과 나무를 라벨에 그려, 뚜껑을 열기 전에도 맛을 짐작할 수 있게 했습니다. 병은 씻어서 다시 쓸 수 있습니다.',
        price: 54_000,
        material: '유리병과 종이 라벨 3개 묶음',
        size: '지름 8 × 높이 13cm',
        stockCount: 15,
        delivery: 'parcel',
    },
    {
        ...getGalleryArtwork('wheat-field'),
        price: 230_000,
        material: '종이에 소프트 파스텔',
        size: '60 × 38cm',
        stockCount: 0,
        delivery: 'parcel',
    },
    {
        id: 'corner-bookshop',
        title: '모퉁이 책방',
        artistName: '임하늘',
        field: FIELDS.branding,
        image: cornerBookshopImage,
        imageWidth: 1240,
        imageHeight: 900,
        imageAlt: '펼친 책 모양 로고를 간판, 책, 무늬, 가방에 적용한 브랜딩',
        description:
            '골목 모퉁이에 문을 연 서점의 로고와 응용 디자인입니다. 펼친 책을 세우면 모퉁이 집의 지붕이 됩니다.',
        price: 590_000,
        material: '로고와 응용 디자인 파일',
        size: '로고 2종, 응용 4종',
        stockCount: 1,
        delivery: 'download',
    },
    {
        ...getGalleryArtwork('kettle-and-pears'),
        price: 85_000,
        material: '종이에 펜',
        size: '42 × 30cm',
        stockCount: 1,
        delivery: 'parcel',
    },
];

export const findArtwork = (artworkId: string | null) => ARTWORKS.find(({ id }) => id === artworkId);
