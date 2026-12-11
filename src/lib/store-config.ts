import type { OrderStatusKey } from "./types";

export interface DeliveryZoneConfig {
  id: string;
  title: string;
  fee: number;
  freeThreshold: number | null;
  eta: string;
  coverage: string;
  note: string;
  isPickup?: boolean;
}

export interface OrderStatusDefinition {
  key: OrderStatusKey;
  label: string;
  description: string;
  step: number;
}

export const STORE_CONFIG = {
  brandName: "ZOOM STORE",
  brandSubtitle: "THE CREATOR UNIVERSE",
  heroHeadline: "CAPTURE WHAT OTHERS CAN'T.",
  heroSublineMn: "Таны төсөөллийг бодит дүрс болгох технологи, төхөөрөмж, шийдлүүд.",
  phone: "77179922",
  email: "zoomstore.mn@gmail.com",
  storeLocation: {
    name: "Zoom Store Showroom & Studio",
    address: "БГД, 24-р хороо, Нарны гүүрний баруун урд 4б байр",
    shortAddress: "Нарны гүүрний баруун урд 4б байр (БГД, 24-р хороо)",
  },
  social: {
    facebook: "https://www.facebook.com/zoomstore.mn",
    instagram: "https://www.instagram.com/zoomstore.mn",
    website: "https://zoomstore.mn/",
  },
  freeDeliveryThreshold: 500000,
  returnPolicyNote:
    "Та хүргэлт хүлээж авснаас хойш 24 цагийн дотор захиалгаа буцаах эсвэл өөр байгаа загвараар солих боломжтой. Буцаалтыг зөвхөн дэлгүүр дээр өөрийн биеэр бүрэн сав баглаа боодолтой хүлээлгэн өгч солиулна.",
  vatPolicyNote:
    "Сайт дээрх үнэ нь НӨАТ тооцоогүй үнэ бөгөөд НӨАТ-тэй худалдан авалт хийх бол 77179922 дугаараар холбогдоно уу.",
  paymentPolicyNote:
    "Төлбөрийг бүрэн шилжүүлснээр захиалга баталгаажна. Гүйлгээний утга дээр утасны дугаар болон захиалгын кодыг бичнэ үү.",
  deliveryZones: [
    {
      id: "ub-city",
      title: "Улаанбаатар хот доторх хүргэлт",
      fee: 10000,
      freeThreshold: 500000,
      eta: "Төлбөр төлөгдсөнөөс хойш 24–48 цагийн дотор хүргэнэ",
      coverage: "Улаанбаатар хот доторх хүргэлтийн бүс (хаяг тодруулж хүргэлтэд гаргана)",
      note: "500,000₮ болон түүнээс дээш худалдан авалтад хот дотор ҮНЭГҮЙ хүргэнэ.",
    },
    {
      id: "store-pickup",
      title: "Zoom Store дэлгүүрээс өөрийн биеэр авах",
      fee: 0,
      freeThreshold: null,
      eta: "Захиалга баталгаажмагц дэлгүүр дээр бэлэн болно",
      coverage: "БГД, 24-р хороо, Нарны гүүрний баруун урд 4б байр",
      note: "Хүргэлтийн төлбөргүй · Төхөөрөмжөө биетээр шалгаж, зөвлөгөө авч хүлээн авах боломжтой.",
      isPickup: true,
    },
    {
      id: "rural-transport",
      title: "Орон нутгийн унаа / шуудан / галт тэрэгний тээш",
      fee: 10000,
      freeThreshold: 500000,
      eta: "Захиалга баталгаажсаны дараа орон нутгийн тээвэрт хүлээлгэн өгнө",
      coverage: "21 аймгийн унаа, шуудан болон галт тэрэгний тээшээр илгээнэ",
      note: "Шуудан, галт тэрэгний тээшийн зардлыг урьдчилж тооцно (500,000₮+ хотын унаанд хүргэж өгөх үнэгүй).",
    },
  ] as DeliveryZoneConfig[],
  orderStatuses: [
    {
      key: "pending_payment",
      label: "Төлбөр хүлээгдэж байна",
      description: "Захиалга бүртгэгдсэн · 100% төлбөр баталгаажуулалт хүлээгдэж байна",
      step: 1,
    },
    {
      key: "payment_verified",
      label: "Төлбөр баталгаажсан",
      description: "Төлбөр хүлээн авсан · Zoom Store дэлгүүрээс хаяг тодруулж байна",
      step: 2,
    },
    {
      key: "packing",
      label: "Шалгаж савлаж байна",
      description: "Төхөөрөмжийн бүрдэл, сериал дугаар болон хамгаалалтын савалгааг шалгаж байна",
      step: 3,
    },
    {
      key: "out_for_delivery",
      label: "Хүргэлтэд гарсан",
      description: "Таны захиалга хүргэлтийн ажилтны хамт замдаа гарлаа",
      step: 4,
    },
    {
      key: "delivered",
      label: "Хүргэгдсэн",
      description: "Захиалга амжилттай хүлээлгэн өглөө",
      step: 5,
    },
    {
      key: "cancelled",
      label: "Цуцлагдсан",
      description: "Захиалга цуцлагдсан",
      step: 0,
    },
  ] as OrderStatusDefinition[],
};

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function calculateDeliveryFee(zoneId: string, subtotal: number): number {
  const zone = STORE_CONFIG.deliveryZones.find((z) => z.id === zoneId);
  if (!zone) return subtotal >= STORE_CONFIG.freeDeliveryThreshold ? 0 : 10000;
  if (zone.isPickup) return 0;
  if (zone.freeThreshold !== null && subtotal >= zone.freeThreshold) return 0;
  return zone.fee;
}
