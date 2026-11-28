// 集中管理可自行修改的文字與素材路徑。
// 圖片放在 src/assets/，然後 import 後填入 image 欄位；未提供圖片時顯示佔位框。
export const schools = [
  { id: "yuhong", name: "玉虹國樂社", university: "國立臺北科技大學", image: null, description: "學校與社團介紹待補。", logo: null },
  { id: "lanxuan", name: "嵐軒國樂社", university: "國立臺北商業大學", image: null, description: "學校與社團介紹待補。", logo: null },
  { id: "xianchi", name: "咸池國樂社", university: "國立陽明交通大學", image: null, description: "學校與社團介紹待補。", logo: null },
  { id: "feixue", name: "霏雪國樂社", university: "臺北醫學大學", image: null, description: "學校與社團介紹待補。", logo: null },
  { id: "zhuxuan", name: "筑軒國樂社", university: "國立臺灣科技大學", image: null, description: "學校與社團介紹待補。", logo: null },
  { id: "sizhu", name: "絲竹國樂社", university: "國立臺灣海洋大學", image: null, description: "學校與社團介紹待補。", logo: null },
];

export const pieces = [
  { id: "earth", title: "赤的大地", composer: "十鼓擊樂團", description: "曲目介紹待補。" },
  { id: "deyin", title: "德音", composer: "李博禪", description: "曲名取自《禮記·樂記》：「德者，性之端也；樂者，德之華也。」本曲創作於 2014 年，旨在向中國古代文人音樂家致敬，並傳遞「以德為本、以和為貴」的傳統禮樂精神。\n\n樂曲結合了西方三部曲式與中國傳統「多段連體」的結構思維，在自然流暢的五聲與七聲音階中，透過細膩的轉調與聲部交織，勾勒出如高山流水、曲徑通幽般的意境。全曲由質樸空靈的旋律展開，中段情緒層層推進，展現出文人內斂卻深邃的情感張力，最終回歸平和悠遠，體現「大音希聲、希言自然」的美學境界。" },
  { id: "amei", title: "阿美阿美", composer: "朱雲嵩", description: "曲目介紹待補。" },
  { id: "spring", title: "春", composer: "盧亮輝", description: "曲目介紹待補。" },
  { id: "dragon", title: "彩龍船", composer: "瞿春泉", description: "曲目介紹待補。" },
  { id: "shanbei", title: "陝北三韻", composer: "黃新財", description: "曲目介紹待補。" },
  { id: "jincheng", title: "神遊浯洲醉金城", composer: "朱雲嵩", description: "曲目介紹待補。" },
];

export const credits = {
  hosts: schools.map((school) => `${school.university}　${school.name}`),
  advisors: ["國立臺北科技大學　課外指導組"],
  sponsors: ["友來文化企業社", "沃思多媒體影像工作室"],
};
