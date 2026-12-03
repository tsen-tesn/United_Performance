// 集中管理可自行修改的文字與素材路徑。
// 圖片放在 src/assets/，然後 import 後填入 image 欄位；未提供圖片時顯示佔位框。
import school1Image from "../assets/school/school_1.jpg";
import school2Image from "../assets/school/school_2.jpg";
import school3Image from "../assets/school/school_3.jpg";
import school4Image from "../assets/school/school_4.JPG";
import school5Image from "../assets/school/school_5.png";
import school6Image from "../assets/school/school_6.jpg";
import schoolLogo1 from "../assets/logo/display/logo_1.png";
import schoolLogo2 from "../assets/logo/display/logo_2.png";
import schoolLogo3 from "../assets/logo/display/logo_3.png";
import schoolLogo4 from "../assets/logo/logo_4.png";
import schoolLogo5 from "../assets/logo/display/logo_5.png";
import schoolLogo6 from "../assets/logo/logo_6.png";

const schoolLogos = [
  schoolLogo1,
  schoolLogo2,
  schoolLogo3,
  schoolLogo4,
  schoolLogo5,
  schoolLogo6,
];

export const schools = [
  { id: "yuhong", name: "玉虹國樂社", university: "國立臺北科技大學", image: school1Image, description: "國立臺北科技大學玉虹國樂社致力於推廣國樂文化，讓傳統音樂在年輕世代中延續與創新。社團以團體合奏為核心，透過日常團練、校內外演出與比賽培養默契、累積舞台經驗。我們不僅是學習樂器的社團，更是愛樂者交流的平台，積極與各大專院校跨校合作，讓國樂走出校園。秉持「玉虹」對音樂的熱愛，我們期待以屬於年輕世代的方式，讓國樂被更多人聽見與看見。", clubNaming: "「玉」在中國人心中一直是美好、吉祥的象徵，有所謂「玉子藏珠玉，諸侯藏金石」之謂。\n「虹」則一直是人們心中美麗而絢麗的記憶，雖然虹的出現總是稍縱即逝，但在出現的瞬間，卻能捕捉住一個光輝的永遠，徘徊心中久久不去。", schoolDescription: "國立臺北科技大學坐落於臺北市中心，具悠久歷史與工科傳統，致力於技術創新魚全人教育，在扎實的工程與專業領域之外，亦重視人文素養與藝術多元發展。", logo: null },
  { id: "lanxuan", name: "嵐軒國樂社", university: "國立臺北商業大學", image: school2Image, description: "臺北商業大學嵐軒國樂社成立於1973年，在指導老師及一代代社員的用心投入及共同努力下，樂聲已飄揚54年，社員秉持著對於國樂的熱愛，在積極參與國內外國樂比賽及交流活動以提升音樂技能與表演水平外，也時常相互砥礪、學習，並培養深厚的同儕情感，此外，社團每年也定期與他校舉辦聯合音樂會，以樂會友、交流彼此豐碩的成果。", clubNaming: "「嵐」代表隨風飄揚的樂聲，「軒」帶有高雅、古典的感覺，所以「嵐軒」象徵國樂的聲音悠揚飄散也展現國樂傳統右優雅的特色", schoolDescription: "國立臺北商業大學是一所位於臺北市中正區及桃園市平鎮區的國立大學，亦是臺灣少數已商業類科系為主、唯一以「商業」命名的大專院校。", logo: null },
  { id: "xianchi", name: "咸池國樂社", university: "國立陽明交通大學", image: school3Image, description: "咸池國樂社創立於1975年，成立於國立陽明醫學院時期，以推廣傳統音樂、培養音樂人才為宗旨。社員來自不同科系，透過定期團練、專業指導及校際交流，培養演奏技巧與合奏默契。多年來，咸池積極參與全國學生音樂比賽，屢獲佳績，也透過校內演出、巡迴表演及跨校合作，讓更多人認識國樂之美。歷經五十餘年，咸池將持續傳承傳弄因月，為社團注入新的活力", logo: null },
  { id: "feixue", name: "霏雪國樂社", university: "臺北醫學大學　　", image: school4Image, description: "「絲竹有韻，知音相逢。」飛雪國樂社由一群熱愛國樂、珍惜傳統音樂文化的學生組成，因音樂相聚，以樂會友。我們致力於傳承國樂之美，並打造交流與學習的空間，讓不同背景、不同演奏經驗的同學，都能在音樂中找到歸屬。對我們而言，國樂不僅是演奏藝術更是情感的交流與文化的延續。我們期望透過音樂凝聚彼此，讓傳統躍升持續綻放新的生命力。", logo: null },
  { id: "zhuxuan", name: "筑軒國樂社", university: "國立臺灣科技大學", image: school5Image, description: "國立臺灣科技大學筑軒國樂社成立於民國六十六年，現有約二十名社員，編制涵蓋吹管、拉弦、彈撥、打擊、低音五大聲部，以精緻細膩的絲竹室內樂為主。社團在深耕經典傳統曲目之餘，亦積極嘗試流行改編與社員原創作品，展現多元風貌。秉持「筑夢樂章、以樂會友」的精神，社員以嚴謹態度與熱忱面對每次練習與演出，期盼透過舞台歷練突破自我，將國樂之美深刻傳遞給每一位聽眾。", logo: null },
  { id: "sizhu", name: "絲竹國樂社", university: "國立臺灣海洋大學", image: school6Image, description: "國立臺灣海洋大學絲竹國樂社致力於推廣傳統音樂文化，讓國樂在校園中綻放新生命。社團以合奏為核心，曲風涵蓋傳統經典與現代創新；社員透過日常團練、校內外演出與跨校交流，從生疏走向默契，在舞台歷練中累積珍貴回憶。「絲竹」不僅匯聚不同背景的愛樂者建立深厚情誼，更期盼如海洋容納百川般，在傳承底蘊的同時注入年輕活力，於海風與樂聲交織的歲月裡，奏出屬於海大絲竹的青春樂章。", logo: null },
].map((school, index) => ({
  ...school,
  clubNaming: school.clubNaming ?? "",
  schoolDescription: school.schoolDescription ?? "",
  logo: school.logo ?? schoolLogos[index],
}));

export const pieces = [
  { id: "earth", title: "赤の大地", composer: "Christopher Hardy", description: "《赤の大地》是一首充滿原始力量與強烈節奏感的打擊樂作品。全曲僅運用膜質打擊樂器，融合多種擊鼓風格，透過豐富的節奏變化與演奏者之間的相互呼應，展現打擊樂獨特的音樂張力。\n\n樂曲以充滿爆發力的節奏揭開序幕，中段透過獨奏與樂器間的對話，交織出富有層次的音樂變化，隨後逐漸累積能量，將情緒推向激昂的終章。作曲者以「熾熱、灼燒、燃燒」作為作品的核心意象，期望演奏者透過速度、力度與節奏的交錯，呈現如烈火般奔放而炙熱的生命力，帶領聽眾感受震撼人心的打擊樂魅力。" },
  { id: "deyin", title: "德音", composer: "李博禪", description: "曲名取自《禮記·樂記》：「德者，性之端也；樂者，德之華也。」本曲創作於 2014 年，旨在向中國古代文人音樂家致敬，並傳遞「以德為本、以和為貴」的傳統禮樂精神。\n\n樂曲結合了西方三部曲式與中國傳統「多段連體」的結構思維，在自然流暢的五聲與七聲音階中，透過細膩的轉調與聲部交織，勾勒出如高山流水、曲徑通幽般的意境。全曲由質樸空靈的旋律展開，中段情緒層層推進，展現出文人內斂卻深邃的情感張力，最終回歸平和悠遠，體現「大音希聲、希言自然」的美學境界。" },
  { id: "amei", title: "阿美阿美", composer: "朱雲嵩", description: "《阿美！阿美！》為作曲家朱雲嵩創作的經典國樂合奏作品，以隨想曲的自由手法，巧妙揉合三首深具代表性的阿美族傳統古調——〈勇士歌〉、〈深夜裡的呼喚〉與〈思念〉。\n\n全曲以輕快跳躍的舞曲節奏揭開序幕，彷彿歌聲由遠方山谷悠揚傳來。〈勇士歌〉展現群體的剛毅與生命活力；〈深夜裡的呼喚〉在靜謐音色中流露夜色裡的深情應和；〈思念〉則細膩刻畫對人與自然、家園的真摯眷戀。\n\n作曲家透過國樂合奏豐富的音色層次與絲竹律動，不僅保存了原住民歌謠純真質樸的韻味，更進一步昇華出「天地人合一」的深遠意境，引領聽眾在奔放熱情的旋律中，感受台灣土地最動人的生命力。" },
  { id: "spring", title: "春", composer: "盧亮輝", description: "《春》為作曲家盧亮輝創作於1979年的經典國樂合奏曲，也是其著名《四季》套曲的首部曲。樂曲旋律優美流暢、結構完整，洋溢著對春天的讚頌與對未來的無限希望。\n\n全曲分為三個部分，勾勒出春日由晨曦到繁盛的生動景致。\n\n首段〈春晨〉由胡琴以細膩的顫弓模擬破曉微光，隨後古箏與揚琴奏出潺潺流水般的音韻，引出溫暖抒情的慢板主題；\n\n中段〈春遊〉轉為輕快活潑的小快板迴旋曲，並以竹笛巧妙模仿清脆鳥鳴，描繪人們踏青嬉遊的喜悅；\n\n末段〈春頌〉由熱烈奔放的快板推向氣勢恢宏的廣板，再次展現春天的主題，在輝煌的音響中傳遞萬物復甦的蓬勃朝氣。" },
  { id: "dragon", title: "彩龍船", composer: "瞿春泉", description: "《彩龍船》為著名指揮家暨作曲家瞿春泉創作於1994年的國樂合奏曲。樂曲以流傳於黃河流域的民間歌舞「跑旱船」為音樂素材發展而成，將傳統節慶與民俗技藝化為鮮活生動的音畫，展現濃郁的地方風情與民族色彩。\n\n全曲節奏明快多變、情緒熱烈奔放。作曲家巧妙運用鑼、鼓、鈸等打擊樂器，結合高亢嘹亮的嗩吶與吹管、拉弦、彈撥聲部，生動刻劃出彩布裝飾華麗的旱船造型，以及扮演老船夫、女遊客等角色在節慶中邊唱邊舞的熱鬧場面。樂曲在歡騰的鼓點與緊湊的旋律交織下步步推向高潮，洋溢著歡慶佳節的喜悅與蓬勃生命力。" },
  { id: "shanbei", title: "陝北三韻", composer: "黃新財", description: "《陝北三韻》為作曲家黃新財創作於1991年的經典國樂合奏曲，取材自陝北民間音樂與地方戲曲元素，以豐富多元的音樂語彙，生動描繪黃土高原的廣袤遼闊，以及當地濃厚的人文風情與生命熱情。\n\n全曲分為三個性格鮮明的樂段。首段以木魚搭配彈撥樂器，模擬馬車行進在黃土高坡上的顛簸律動，笛子、二胡與板胡輪番奏出輕快淳樸的旋律；中段轉為三拍子的抒情慢板，在深情浪漫的樂音中流露一絲蒼茫與眷戀；末段由高亢嘹亮的嗩吶引領進入緊湊快板，吹管與拉弦以雙主題交織追逐，張力十足，最終在慷慨激昂的壯麗音響中推向全曲高潮。" },
  { id: "jincheng", title: "神遊浯洲醉金城", composer: "朱雲嵩", description: "《神遊浯洲醉金城》為作曲家朱雲嵩於2016年應金門縣金城鎮公所委託創作的國樂合奏曲。金門古稱「浯洲」，除了大眾熟知的海防重鎮與軍事風貌外，自宋明清以來更是文風鼎盛、名士輩出的人文寶地。作曲家深入探尋當地歷史底蘊，伴隨著香醇的高粱酒韻，將金門人勤奮樂觀、豪爽重情的精神化作音符。\n\n樂曲以熱鬧歡快的節奏揭開序幕，胡琴悠揚的旋律勾勒出百姓安居樂業的繁榮景象，嗩吶與吹管聲部則展現出「固若金湯、雄鎮海門」的磅礡氣勢。中段轉為如歌的慢板，宛如說書人娓娓道來金門歷經的繁華與滄桑，最終在充滿希望的昂揚樂聲中，引領聽眾神遊這座古樸迷人的後浦小鎮。" },
];

export const credits = {
  hosts: schools.map((school) => `${school.university}　${school.name}`),
  advisors: ["國立臺北科技大學　課外指導組"],
  sponsors: ["友來文化企業社", "沃思多媒體影像工作室"],
};


export const string_ensemble = [
  {id: "gouhu", name: "高胡", people: ["魏子恩" ,"楊　鎮"]},
  {id: "erhu", name: "二胡 I", people: ["尤寬哲", "陳宥中", "李昕穎", "謝明劭", "施奕安", "林軒楷", "廖家佑", "吳聿耘"]},
  {id: "erhu_2", name: "二胡 II", people: ["陳嘉恩", "洪祐陞", "黃郁翔", "蔡亞勳", "丘世宇", "李昕芸", "高靖叡", "枋志深", "林明叡",]},
  {id: "zhonghu", name: "中胡", people: ["顏靖侑", "謝欣達"]}
];

export const wind_ensemble = [
  {id: "goushen", name: "高笙", people: ["陳彥岑", "李書涵"]},
  {id: "zhongsheng", name: "中笙", people: ["崔宸敏", "宋旻哲"]},
  {id: "bangdi", name: "梆笛", people: ["林郁清", "朱茜云", "余沁紋"]},
  {id: "chudi", name: "曲笛", people: ["林紀綸", "徐宇辰", "廖建勳"]},
  {id: "dadi", name: "大笛", people: ["朱茜云", "余沁紋"]},
  {id: "gousou", name: "高嗩", people: ["紀文凱", "馬基翰"]},
  {id: "zhongsou", name: "中嗩", people: ["郭宏毅"]},
  {id: "tsizhongsou", name: "次中嗩", people: ["張騰元"]}
];

export const plucked_ensemble = [
  {id: "yangqin", name: "揚琴", people: ["朱依岑", "林宥澄"]},
  {id: "liuqin", name: "柳琴", people: ["曹芷睿", "徐婉珍", "劉馥瑄", "邱子珊"]},
  {id: "pipa", name: "琵琶", people: ["李侑勳", "林孜諭", "許瑋庭", "黃湘期"]},
  {id: "zhongruan", name: "中阮", people: ["程椿庭", "張晉愷", "林采臻", "陳郁文"]},
  {id: "daruan", name: "大阮", people: ["曾　峰"]},
  {id: "guqin", name: "古箏", people: ["林姵岑"]}
];

export const bass_ensemble = [
  {id: "Cello", name: "Cello", people: ["黃絢俞", "許之寧", "張鈞皓", "葉文凱"]},
  {id: "DoubleBass", name: "Bass", people: ["陳奕旭"]}
];

export const percussion_ensemble = [
  {id: "dagi", name: "打擊", people: ["趙子緯", "侯君翰",  "鄭丞晏", "佐竹佳音", "徐靖甯","孫珮芯", "林宥澄", "易昀立"]}
];

export const cadre = [
  {id: "general_coordinator", name: "總召", people: ["賴宥菖"]},
  {id: "secretary", name: "秘書", people: ["陳彥岑", "謝明劭", "李書涵", "徐婉珍"]},
  {id: "band_stage", name: "樂團、舞台", people: ["李昕穎", "侯君翰", "馬基翰", "楊　鎮"]},
  {id: "public_visual", name: "公關、美宣", people: ["孫珮芯", "徐宇辰", "徐靖甯"]},
  {id: "maneuverable", name: "機動", people: ["蔡亞勳", "鄭丞晏"]},
  {id: "school_responsible", name: "各校負責人", people: ["李書涵", "李昕穎", "徐婉珍", "李上懿"]}
];