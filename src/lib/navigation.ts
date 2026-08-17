const navigationLabels: Record<string, string> = {
  HOME: "ホーム",
  TECHNOLOGY: "加工・設備",
  CAPABILITY: "対応範囲",
  BUSINESS: "事業内容",
  "REAL ESTATE": "不動産",
  SERVICE: "サービス",
  PRODUCTS: "製品",
  EQUIPMENT: "設備",
  WORKS: "施工例",
  MAINTENANCE: "保全・管理",
  PROCESS: "加工工程",
  COMPANY: "会社情報",
  CONTACT: "お問い合わせ",
};

export function navigationLabel(label: string) {
  return navigationLabels[label] ?? label;
}
