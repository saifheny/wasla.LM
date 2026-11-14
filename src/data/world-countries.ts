/* Global Countries (199): ITU Mobile Validation Rules, Landmark Photos & Typo-Tolerant Search */

export interface IntlCountry {
  cc: string;
  dial: string;
  nameEn: string;
  nameAr: string;
  minLen: number;
  maxLen: number;
  pat: string;
  trunk: string;
  sample: string;
  landTitle: string;
  img: string;
  aliases: string;
}

const RAW_COUNTRIES: Array<[string, string, string, string, number, number, string, string, string, string, string, string]> = [
  [
    "EG",
    "+20",
    "Egypt",
    "مصر",
    8,
    10,
    "[189]\\d{8,9}|[24-6]\\d{8}|[135]\\d{7}",
    "0",
    "1012345678",
    "أهرامات الجيزة",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg/330px-Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg",
    "egypt masr misr القاهره القاهرة الجيزه الاسكندرية"
  ],
  [
    "SA",
    "+966",
    "Saudi Arabia",
    "السعودية",
    9,
    10,
    "92\\d{7}|(?:[15]|8\\d)\\d{8}",
    "0",
    "501234567",
    "المسجد الحرام بمكة",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg/330px-Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg",
    "المملكة العربية السعودية ksa riyadh jeddah makkah السعودية مكة الرياض جدة سعودية"
  ],
  [
    "AE",
    "+971",
    "United Arab Emirates",
    "الإمارات",
    5,
    12,
    "(?:[4-7]\\d|9[0-689])\\d{7}|800\\d{2,9}|[2-4679]\\d{7}",
    "0",
    "501234567",
    "برج خليفة",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg/330px-Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg",
    "الإمارات العربية المتحدة uae dubai abudhabi الامارات دبي ابوظبي الشارقة"
  ],
  [
    "KW",
    "+965",
    "Kuwait",
    "الكويت",
    7,
    8,
    "18\\d{5}|(?:[2569]\\d|41)\\d{6}",
    "0",
    "50123456",
    "أبراج الكويت",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/8/8c/Kuwait_Towers_RB.jpg/330px-Kuwait_Towers_RB.jpg",
    "kuwait الكويتي الكويت"
  ],
  [
    "QA",
    "+974",
    "Qatar",
    "قطر",
    7,
    11,
    "800\\d{4}|(?:2|800)\\d{6}|(?:0080|[3-7])\\d{7}",
    "0",
    "33123456",
    "متحف الفن الإسلامي بالدوحة",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c7/Museum_of_Islamic_Art_in_Doha%2C_Qatar_%2832673171432%29.jpg/330px-Museum_of_Islamic_Art_in_Doha%2C_Qatar_%2832673171432%29.jpg",
    "qatar doha الدوحة قطر"
  ],
  [
    "BH",
    "+973",
    "Bahrain",
    "البحرين",
    8,
    8,
    "[136-9]\\d{7}",
    "0",
    "36123456",
    "مركز البحرين التجاري العالمي",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f1/Bahrain_WTC.JPG/330px-Bahrain_WTC.JPG",
    ""
  ],
  [
    "OM",
    "+968",
    "Oman",
    "عُمان",
    7,
    9,
    "(?:1505|[279]\\d{3}|500)\\d{4}|800\\d{5,6}",
    "0",
    "91234567",
    "جامع السلطان قابوس الأكبر",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/5/5b/Sultan_Qaboos_Grand_Mosque_RB.jpg/330px-Sultan_Qaboos_Grand_Mosque_RB.jpg",
    ""
  ],
  [
    "JO",
    "+962",
    "Jordan",
    "الأردن",
    8,
    9,
    "(?:(?:[2689]|7\\d)\\d|32|53)\\d{6}",
    "0",
    "791234567",
    "البتراء",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Al_Deir_Petra.JPG/330px-Al_Deir_Petra.JPG",
    "jordan amman عمان الاردن"
  ],
  [
    "PS",
    "+970",
    "Palestinian Territories",
    "فلسطين",
    8,
    10,
    "[2489]2\\d{6}|(?:1\\d|5)\\d{8}",
    "0",
    "591234567",
    "المسجد الأقصى",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Jerusalem-A-Quds-2013%282%29-Aerial-Al-Aqsa_Mosque_Compound-%28south_exposure%29.jpg/330px-Jerusalem-A-Quds-2013%282%29-Aerial-Al-Aqsa_Mosque_Compound-%28south_exposure%29.jpg",
    "palestine jerusalem gaza القدس غزة فلسطين"
  ],
  [
    "LB",
    "+961",
    "Lebanon",
    "لبنان",
    7,
    8,
    "[27-9]\\d{7}|[13-9]\\d{6}",
    "0",
    "71123456",
    "معابد بعلبك",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Platinum_Tower_3_-_Beirut_-_Nabil_Gholam_Achitects.jpg/330px-Platinum_Tower_3_-_Beirut_-_Nabil_Gholam_Achitects.jpg",
    "lebanon beirut بيروت لبنان"
  ],
  [
    "SY",
    "+963",
    "Syria",
    "سوريا",
    8,
    9,
    "[1-39]\\d{8}|[1-5]\\d{7}",
    "0",
    "931234567",
    "الجامع الأموي بدمشق",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Umayyad_Mosque%2C_Damascus.jpg/330px-Umayyad_Mosque%2C_Damascus.jpg",
    "syria damascus دمشق حلب سوريا"
  ],
  [
    "IQ",
    "+964",
    "Iraq",
    "العراق",
    8,
    10,
    "(?:1|7\\d\\d)\\d{7}|[2-6]\\d{7,8}",
    "0",
    "7701234567",
    "ملوية سامراء",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Samrraa_05.jpg/330px-Samrraa_05.jpg",
    "iraq baghdad بغداد العراق"
  ],
  [
    "YE",
    "+967",
    "Yemen",
    "اليمن",
    7,
    9,
    "(?:1|7\\d)\\d{7}|[1-7]\\d{6}",
    "0",
    "711234567",
    "شبام حضرموت",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%B4%D8%A8%D8%A7%D9%85_%D8%AD%D8%B6%D8%B1%D9%85%D9%88%D8%AA.jpg/330px-%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%B4%D8%A8%D8%A7%D9%85_%D8%AD%D8%B6%D8%B1%D9%85%D9%88%D8%AA.jpg",
    "yemen sanaa صنعاء عدن اليمن"
  ],
  [
    "SD",
    "+249",
    "Sudan",
    "السودان",
    9,
    9,
    "[19]\\d{8}",
    "0",
    "911234567",
    "أهرامات البجراوية",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/NubianMeroePyramids30sep2005%282%29.jpg/330px-NubianMeroePyramids30sep2005%282%29.jpg",
    "sudan khartoum الخرطوم السودان"
  ],
  [
    "LY",
    "+218",
    "Libya",
    "ليبيا",
    9,
    9,
    "[2-9]\\d{8}",
    "0",
    "911234567",
    "لبدة الكبرى",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Leptis_Magna_%2829%29_%288288918733%29.jpg/330px-Leptis_Magna_%2829%29_%288288918733%29.jpg",
    "libya tripoli طرابلس بنغازي ليبيا"
  ],
  [
    "TN",
    "+216",
    "Tunisia",
    "تونس",
    8,
    8,
    "[2-57-9]\\d{7}",
    "0",
    "20123456",
    "مسرح الجم",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/The_Amphitheatre_of_El_Jem%2C_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis%2C_the_estimated_capacity_is_35%2C000%2C_Tunisia_-_52717762494.jpg/330px-The_Amphitheatre_of_El_Jem%2C_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis%2C_the_estimated_capacity_is_35%2C000%2C_Tunisia_-_52717762494.jpg",
    "tunisia tunis تونس"
  ],
  [
    "DZ",
    "+213",
    "Algeria",
    "الجزائر",
    8,
    9,
    "(?:[1-4]|[5-79]\\d|80)\\d{7}",
    "0",
    "550123456",
    "الجزائر العاصمة",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Notre_Dame_d%27Afrique2_cropped.jpg/330px-Notre_Dame_d%27Afrique2_cropped.jpg",
    "algeria algiers الجزائر وهران"
  ],
  [
    "MA",
    "+212",
    "Morocco",
    "المغرب",
    9,
    9,
    "[5-8]\\d{8}",
    "0",
    "612345678",
    "مسجد الحسن الثاني",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/c/ce/Hassan_II_mosque%2C_Casablanca_2.jpg/330px-Hassan_II_mosque%2C_Casablanca_2.jpg",
    "morocco casablanca rabat المغرب الدار البيضاء الرباط"
  ],
  [
    "MR",
    "+222",
    "Mauritania",
    "موريتانيا",
    8,
    8,
    "(?:[2-4]\\d\\d|800)\\d{5}",
    "0",
    "51234567",
    "شنقيط",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Chinguetti-Vue_Goblale_Vieille_ville.jpg/330px-Chinguetti-Vue_Goblale_Vieille_ville.jpg",
    ""
  ],
  [
    "DJ",
    "+253",
    "Djibouti",
    "جيبوتي",
    8,
    8,
    "(?:2\\d|77)\\d{6}",
    "0",
    "51234567",
    "بحيرة عسل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Lake_Assal_NASA.jpg/330px-Lake_Assal_NASA.jpg",
    ""
  ],
  [
    "SO",
    "+252",
    "Somalia",
    "الصومال",
    6,
    9,
    "[346-9]\\d{8}|[12679]\\d{7}|[1-5]\\d{6}|[1348]\\d{5}",
    "0",
    "512345678",
    "لاس غيل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Laas_Geel.jpg/330px-Laas_Geel.jpg",
    ""
  ],
  [
    "KM",
    "+269",
    "Comoros",
    "جزر القمر",
    7,
    7,
    "[3478]\\d{6}",
    "0",
    "5123456",
    "جبل القرطالة",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Mount_Karthala_%2811000398163%29.jpg/330px-Mount_Karthala_%2811000398163%29.jpg",
    ""
  ],
  [
    "US",
    "+1",
    "United States",
    "أمريكا",
    10,
    10,
    "[2-9]\\d{9}|3\\d{6}",
    "0",
    "4155550123",
    "تمثال الحرية",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/330px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg",
    "الولايات المتحدة usa america united states واشنطن نيويورك امريكا الامريكية"
  ],
  [
    "CA",
    "+1",
    "Canada",
    "كندا",
    7,
    10,
    "(?:[2-8]\\d|90)\\d{8}|3\\d{6}",
    "0",
    "4165550123",
    "برج سي إن",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/CN_Tower_from_Puente_de_Luz%2C_Toronto%2C_Ontario%2C_2025-08-25_01.jpg/500px-CN_Tower_from_Puente_de_Luz%2C_Toronto%2C_Ontario%2C_2025-08-25_01.jpg",
    ""
  ],
  [
    "GB",
    "+44",
    "United Kingdom",
    "بريطانيا",
    7,
    10,
    "[1-357-9]\\d{9}|[18]\\d{8}|8\\d{6}",
    "0",
    "7700900123",
    "ساعة بيغ بن",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg/330px-Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg",
    "المملكة المتحدة uk england london scotland بريطانيا لندن انجلترا المملكة المتحدة"
  ],
  [
    "DE",
    "+49",
    "Germany",
    "ألمانيا",
    4,
    15,
    "[2579]\\d{5,14}|49(?:[34]0|69|8\\d)\\d\\d?|49(?:37|49|60|7[089]|9\\d)\\d{1,3}|49(?:2[024-9]|3[2-689]|7[1-7])\\d{1,8}|(?:1|[368]\\d|4[0-8])\\d{3,13}|49(?:[015]\\d|2[13]|31|[46][1-8])\\d{1,9}",
    "0",
    "15123456789",
    "بوابة براندنبورغ",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Brandenburger_Tor_abends.jpg/330px-Brandenburger_Tor_abends.jpg",
    "germany deutsch berlin munich المانيا برلين ميونخ"
  ],
  [
    "FR",
    "+33",
    "France",
    "فرنسا",
    9,
    9,
    "[1-9]\\d{8}",
    "0",
    "612345678",
    "برج إيفل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/MG-Paris-Champ_de_Mars.jpg/330px-MG-Paris-Champ_de_Mars.jpg",
    "france paris فرنسا باريس"
  ],
  [
    "IT",
    "+39",
    "Italy",
    "إيطاليا",
    6,
    12,
    "0\\d{5,10}|1\\d{8,10}|3(?:[0-8]\\d{7,10}|9\\d{7,8})|(?:43|55|70)\\d{8}|8\\d{5}(?:\\d{2,4})?",
    "0",
    "3123456789",
    "الكولوسيوم",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/330px-Colosseo_2020.jpg",
    "italy rome milan إيطاليا ايطاليا روما"
  ],
  [
    "ES",
    "+34",
    "Spain",
    "إسبانيا",
    9,
    9,
    "[5-9]\\d{8}",
    "0",
    "612345678",
    "ساغرادا فاميليا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/SF_maig_2_cropped.jpg/330px-SF_maig_2_cropped.jpg",
    "spain madrid barcelona إسبانيا اسبانيا مدريد"
  ],
  [
    "TR",
    "+90",
    "Turkey",
    "تركيا",
    7,
    13,
    "4\\d{6}|8\\d{11,12}|(?:[2-58]\\d\\d|900)\\d{7}",
    "0",
    "5012345678",
    "آيا صوفيا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/330px-Hagia_Sophia_%28228968325%29.jpeg",
    "turkey turkiye istanbul ankara تركيا اسطنبول انقرة"
  ],
  [
    "RU",
    "+7",
    "Russia",
    "روسيا",
    10,
    14,
    "8\\d{13}|[347-9]\\d{9}",
    "0",
    "9123456789",
    "كاتدرائية القديس باسيل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Saint_Basil%27s_Cathedral_in_Moscow.jpg/330px-Saint_Basil%27s_Cathedral_in_Moscow.jpg",
    "russia moscow روسيا موسكو"
  ],
  [
    "CN",
    "+86",
    "China",
    "الصين",
    7,
    12,
    "(?:(?:1[03-689]|2\\d)\\d\\d|6)\\d{8}|1\\d{10}|[126]\\d{6}(?:\\d(?:\\d{2})?)?|86\\d{5,6}|(?:[3-579]\\d|8[0-57-9])\\d{5,9}",
    "0",
    "13800138000",
    "سور الصين العظيم",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/330px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg",
    "china beijing shanghai الصين بكين شنغهاي"
  ],
  [
    "JP",
    "+81",
    "Japan",
    "اليابان",
    8,
    17,
    "00[1-9]\\d{6,14}|[257-9]\\d{9}|(?:00|[1-9]\\d\\d)\\d{6}",
    "0",
    "9012345678",
    "جبل فوجي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg/330px-View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg",
    "japan tokyo اليابان طوكيو"
  ],
  [
    "KR",
    "+82",
    "South Korea",
    "كوريا الجنوبية",
    5,
    14,
    "00[1-9]\\d{8,11}|(?:[12]|5\\d{3})\\d{7}|[13-6]\\d{9}|(?:[1-6]\\d|80)\\d{7}|[3-6]\\d{4,5}|(?:00|7)0\\d{8}",
    "0",
    "5123456789",
    "قصر غيونغبوك",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/%EA%B4%91%ED%99%94%EB%AC%B8_%EC%9B%94%EB%8C%80.jpg/330px-%EA%B4%91%ED%99%94%EB%AC%B8_%EC%9B%94%EB%8C%80.jpg",
    "south korea seoul كوريا الجنوبية سيول"
  ],
  [
    "IN",
    "+91",
    "India",
    "الهند",
    8,
    13,
    "(?:000800|[2-9]\\d\\d)\\d{7}|1\\d{7,12}",
    "0",
    "9812345678",
    "تاج محل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/330px-Taj_Mahal_%28Edited%29.jpeg",
    "india delhi mumbai الهند دلهي"
  ],
  [
    "PK",
    "+92",
    "Pakistan",
    "باكستان",
    8,
    12,
    "122\\d{6}|[24-8]\\d{10,11}|9(?:[013-9]\\d{8,10}|2(?:[01]\\d\\d|2(?:[06-8]\\d|1[01]))\\d{7})|(?:[2-8]\\d{3}|92(?:[0-7]\\d|8[1-9]))\\d{6}|[24-9]\\d{8}|[89]\\d{7}",
    "0",
    "5123456789",
    "مسجد بادشاهي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Badshahi_Mosque_front_picture.jpg/330px-Badshahi_Mosque_front_picture.jpg",
    ""
  ],
  [
    "BD",
    "+880",
    "Bangladesh",
    "بنغلاديش",
    6,
    10,
    "[1-469]\\d{9}|8[0-79]\\d{7,8}|[2-79]\\d{8}|[2-9]\\d{7}|[3-9]\\d{6}|[57-9]\\d{5}",
    "0",
    "5123456789",
    "مبنى البرلمان في دكا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/National_Assembly_of_Bangladesh_%2810%29.jpg/330px-National_Assembly_of_Bangladesh_%2810%29.jpg",
    ""
  ],
  [
    "ID",
    "+62",
    "Indonesia",
    "إندونيسيا",
    7,
    17,
    "00[1-9]\\d{9,14}|(?:[1-36]|8\\d{5})\\d{6}|00\\d{9}|[1-9]\\d{8,10}|[2-9]\\d{7}",
    "0",
    "5123456789",
    "معبد بوروبودور",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pradaksina.jpg/330px-Pradaksina.jpg",
    ""
  ],
  [
    "MY",
    "+60",
    "Malaysia",
    "ماليزيا",
    8,
    10,
    "1\\d{8,9}|(?:3\\d|[4-9])\\d{7}",
    "0",
    "5123456789",
    "برجا بتروناس",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/AMH-6472-KB_Battle_for_Malacca_between_the_VOC_fleet_and_the_Portuguese%2C_1606.jpg/500px-AMH-6472-KB_Battle_for_Malacca_between_the_VOC_fleet_and_the_Portuguese%2C_1606.jpg",
    ""
  ],
  [
    "SG",
    "+65",
    "Singapore",
    "سنغافورة",
    8,
    11,
    "(?:(?:1\\d|8)\\d\\d|7000)\\d{7}|[3689]\\d{7}",
    "0",
    "5123456789",
    "مارينا باي ساندز",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Marina_Bay_Sands_%28I%29.jpg/330px-Marina_Bay_Sands_%28I%29.jpg",
    ""
  ],
  [
    "AU",
    "+61",
    "Australia",
    "أستراليا",
    5,
    12,
    "1(?:[0-79]\\d{7}(?:\\d(?:\\d{2})?)?|8[0-24-9]\\d{7})|[2-478]\\d{8}|1\\d{4,7}",
    "0",
    "5123456789",
    "دار أوبرا سيدني",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Sydney_Opera_House_2026.jpg/330px-Sydney_Opera_House_2026.jpg",
    ""
  ],
  [
    "BR",
    "+55",
    "Brazil",
    "البرازيل",
    8,
    11,
    "(?:[1-46-9]\\d\\d|5(?:[0-46-9]\\d|5[0-46-9]))\\d{8}|[1-9]\\d{9}|[3589]\\d{8}|[34]\\d{7}",
    "0",
    "5123456789",
    "تمثال المسيح الفادي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Christ_the_Redeemer_-_Cristo_Redentor.jpg/330px-Christ_the_Redeemer_-_Cristo_Redentor.jpg",
    "brazil rio البرازيل"
  ],
  [
    "AR",
    "+54",
    "Argentina",
    "الأرجنتين",
    10,
    11,
    "(?:11|[89]\\d\\d)\\d{8}|[2368]\\d{9}",
    "0",
    "5123456789",
    "مسلة بوينس آيرس",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Panorama_Obelisco_de_Buenos_Aires_2019.jpg/330px-Panorama_Obelisco_de_Buenos_Aires_2019.jpg",
    ""
  ],
  [
    "MX",
    "+52",
    "Mexico",
    "المكسيك",
    10,
    10,
    "[2-9]\\d{9}",
    "0",
    "5123456789",
    "تشيتشن إيتزا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/330px-Chichen_Itza_3.jpg",
    ""
  ],
  [
    "AF",
    "+93",
    "Afghanistan",
    "أفغانستان",
    9,
    9,
    "[2-7]\\d{8}",
    "0",
    "512345678",
    "مئذنة جام",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Jam_afghan_architecture_harirud_brick.jpg/330px-Jam_afghan_architecture_harirud_brick.jpg",
    ""
  ],
  [
    "AL",
    "+355",
    "Albania",
    "ألبانيا",
    6,
    9,
    "(?:700\\d\\d|900)\\d{3}|8\\d{5,7}|(?:[2-5]|6\\d)\\d{7}",
    "0",
    "512345678",
    "بيرات",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Berat_57.jpg/330px-Berat_57.jpg",
    ""
  ],
  [
    "AD",
    "+376",
    "Andorra",
    "أندورا",
    6,
    9,
    "(?:1|6\\d)\\d{7}|[135-9]\\d{5}",
    "0",
    "512345678",
    "أندورا لا فيلا",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/d/da/Casa_de_la_Vall_4.JPG/330px-Casa_de_la_Vall_4.JPG",
    ""
  ],
  [
    "AO",
    "+244",
    "Angola",
    "أنغولا",
    9,
    9,
    "[29]\\d{8}",
    "0",
    "512345678",
    "لواندا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Luanda_2025_focused_%28cropped%29.jpg/330px-Luanda_2025_focused_%28cropped%29.jpg",
    ""
  ],
  [
    "AG",
    "+1",
    "Antigua & Barbuda",
    "أنتيغوا وبربودا",
    10,
    10,
    "(?:268|[58]\\d\\d|900)\\d{7}",
    "0",
    "5123456789",
    "أنتيغوا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Nelson%27s_Dockyard.jpg/330px-Nelson%27s_Dockyard.jpg",
    ""
  ],
  [
    "AM",
    "+374",
    "Armenia",
    "أرمينيا",
    8,
    8,
    "(?:[1-489]\\d|55|60|77)\\d{6}",
    "0",
    "51234567",
    "أرمينيا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Mount_Ararat_and_the_Yerevan_skyline_in_spring_%2850mm%29.jpg/330px-Mount_Ararat_and_the_Yerevan_skyline_in_spring_%2850mm%29.jpg",
    ""
  ],
  [
    "AT",
    "+43",
    "Austria",
    "النمسا",
    4,
    13,
    "1\\d{3,12}|2\\d{6,12}|43(?:(?:0\\d|5[02-9])\\d{3,9}|2\\d{4,5}|[3467]\\d{4}|8\\d{4,6}|9\\d{4,7})|5\\d{4,12}|8\\d{7,12}|9\\d{8,12}|(?:[367]\\d|4[0-24-9])\\d{4,11}",
    "0",
    "5123456789",
    "قصر شونبرون",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Wien_-_Schloss_Sch%C3%B6nbrunn.JPG/330px-Wien_-_Schloss_Sch%C3%B6nbrunn.JPG",
    ""
  ],
  [
    "AZ",
    "+994",
    "Azerbaijan",
    "أذربيجان",
    9,
    9,
    "365\\d{6}|(?:[124579]\\d|60|88)\\d{7}",
    "0",
    "512345678",
    "أبراج اللهب",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Baku_city_at_night.jpg/330px-Baku_city_at_night.jpg",
    ""
  ],
  [
    "BS",
    "+1",
    "Bahamas",
    "جزر البهاما",
    10,
    10,
    "(?:242|[58]\\d\\d|900)\\d{7}",
    "0",
    "5123456789",
    "ناساو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Nassau%2C_Bahamas_aerial_view_%28cropped%29.jpg/330px-Nassau%2C_Bahamas_aerial_view_%28cropped%29.jpg",
    ""
  ],
  [
    "BB",
    "+1",
    "Barbados",
    "بربادوس",
    10,
    10,
    "(?:246|[58]\\d\\d|900)\\d{7}",
    "0",
    "5123456789",
    "بريدجتاون",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Bridgetown_aerial.JPG/330px-Bridgetown_aerial.JPG",
    ""
  ],
  [
    "BY",
    "+375",
    "Belarus",
    "بيلاروس",
    6,
    11,
    "(?:[12]\\d|33|44|902)\\d{7}|8(?:0[0-79]\\d{5,7}|[1-7]\\d{9})|8(?:1[0-489]|[5-79]\\d)\\d{7}|8[1-79]\\d{6,7}|8[0-79]\\d{5}|8\\d{5}",
    "0",
    "5123456789",
    "قلعة مير",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/%D0%9A%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%D0%9C%D0%B8%D1%80%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%B7%D0%B0%D0%BC%D0%BA%D0%B0.JPG/330px-%D0%9A%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%D0%9C%D0%B8%D1%80%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%B7%D0%B0%D0%BC%D0%BA%D0%B0.JPG",
    ""
  ],
  [
    "BE",
    "+32",
    "Belgium",
    "بلجيكا",
    8,
    9,
    "4\\d{8}|[1-9]\\d{7}",
    "0",
    "512345678",
    "الأتوميوم",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/The_Atomium_during_civil_twilight_%28DSCF1135%29.jpg/330px-The_Atomium_during_civil_twilight_%28DSCF1135%29.jpg",
    ""
  ],
  [
    "BZ",
    "+501",
    "Belize",
    "بليز",
    7,
    11,
    "(?:0800\\d|[2-8])\\d{6}",
    "0",
    "5123456789",
    "الثقب الأزرق العظيم",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Great_Blue_Hole.jpg/330px-Great_Blue_Hole.jpg",
    ""
  ],
  [
    "BJ",
    "+229",
    "Benin",
    "بنين",
    8,
    8,
    "[24-689]\\d{7}",
    "0",
    "51234567",
    "كوتونو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Door_of_no_return.jpg/330px-Door_of_no_return.jpg",
    ""
  ],
  [
    "BT",
    "+975",
    "Bhutan",
    "بوتان",
    7,
    8,
    "[17]\\d{7}|[2-8]\\d{6}",
    "0",
    "51234567",
    "دير عش النمر",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Paro_Taktsang%2C_Bhutan_%28edited%29.jpg/330px-Paro_Taktsang%2C_Bhutan_%28edited%29.jpg",
    ""
  ],
  [
    "BO",
    "+591",
    "Bolivia",
    "بوليفيا",
    8,
    9,
    "8001\\d{5}|(?:[2-467]\\d|50)\\d{6}",
    "0",
    "512345678",
    "سالار دي أويوني",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Salar_Uyuni_au01.jpg/330px-Salar_Uyuni_au01.jpg",
    ""
  ],
  [
    "BA",
    "+387",
    "Bosnia & Herzegovina",
    "البوسنة والهرسك",
    8,
    9,
    "6\\d{8}|(?:[35689]\\d|49|70)\\d{6}",
    "0",
    "512345678",
    "جسر موستار",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Mostar_Old_Town_Panorama_2007.jpg/330px-Mostar_Old_Town_Panorama_2007.jpg",
    ""
  ],
  [
    "BW",
    "+267",
    "Botswana",
    "بوتسوانا",
    7,
    10,
    "(?:0800|(?:[37]|800)\\d)\\d{6}|(?:[2-6]\\d|90)\\d{5}",
    "0",
    "5123456789",
    "دلتا أوكافانغو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Okavango_Delta%2C_Botswana1.jpg/330px-Okavango_Delta%2C_Botswana1.jpg",
    ""
  ],
  [
    "BN",
    "+673",
    "Brunei",
    "بروناي",
    7,
    7,
    "[2-578]\\d{6}",
    "0",
    "5123456",
    "جامع السلطان عمر علي سيف الدين",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Sultan_Omar_Ali_Saifuddin_Mosque_with_the_ceremonial_ship.jpg/330px-Sultan_Omar_Ali_Saifuddin_Mosque_with_the_ceremonial_ship.jpg",
    ""
  ],
  [
    "BG",
    "+359",
    "Bulgaria",
    "بلغاريا",
    6,
    12,
    "00800\\d{7}|[2-7]\\d{6,7}|[89]\\d{6,8}|2\\d{5}",
    "0",
    "5123456789",
    "كاتدرائية صوفيا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Catedral_de_Alejandro_Nevski_--_2019_--_Sof%C3%ADa%2C_Bulgaria.jpg/330px-Catedral_de_Alejandro_Nevski_--_2019_--_Sof%C3%ADa%2C_Bulgaria.jpg",
    ""
  ],
  [
    "BF",
    "+226",
    "Burkina Faso",
    "بوركينا فاسو",
    8,
    8,
    "[025-7]\\d{7}",
    "0",
    "51234567",
    "واغادوغو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Ouagadougou_Skyline.jpg/330px-Ouagadougou_Skyline.jpg",
    ""
  ],
  [
    "BI",
    "+257",
    "Burundi",
    "بوروندي",
    8,
    8,
    "(?:[267]\\d|31)\\d{6}",
    "0",
    "51234567",
    "بوروندي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Dioc%C3%A8se_Gitega_y.jpg/330px-Dioc%C3%A8se_Gitega_y.jpg",
    ""
  ],
  [
    "KH",
    "+855",
    "Cambodia",
    "كمبوديا",
    8,
    10,
    "1\\d{9}|[1-9]\\d{7,8}",
    "0",
    "5123456789",
    "أنغكور وات",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/330px-Angkor_Wat.jpg",
    ""
  ],
  [
    "CM",
    "+237",
    "Cameroon",
    "الكاميرون",
    8,
    9,
    "[26]\\d{8}|88\\d{6,7}",
    "0",
    "512345678",
    "جبل الكاميرون",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Mount_Cameroon_view_from_Buea_%28Soppo%29.jpg/330px-Mount_Cameroon_view_from_Buea_%28Soppo%29.jpg",
    ""
  ],
  [
    "CV",
    "+238",
    "Cape Verde",
    "الرأس الأخضر",
    7,
    7,
    "(?:[2-59]\\d\\d|800)\\d{4}",
    "0",
    "5123456",
    "برايا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Pal%C3%A1cio_da_Cultura%2C_Praia%2C_Cape_Verde.jpg/330px-Pal%C3%A1cio_da_Cultura%2C_Praia%2C_Cape_Verde.jpg",
    ""
  ],
  [
    "CF",
    "+236",
    "Central African Republic",
    "جمهورية أفريقيا الوسطى",
    8,
    8,
    "(?:[27]\\d{3}|8776)\\d{4}",
    "0",
    "51234567",
    "بانغي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Bangui_collage.png/330px-Bangui_collage.png",
    ""
  ],
  [
    "TD",
    "+235",
    "Chad",
    "تشاد",
    8,
    8,
    "(?:22|[689]\\d|77)\\d{6}",
    "0",
    "51234567",
    "هضبة إنيدي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/24_Kamele_ziehen_zur_Wasserstelle_im_Ennedi-Gebirge_im_Tschad.jpg/330px-24_Kamele_ziehen_zur_Wasserstelle_im_Ennedi-Gebirge_im_Tschad.jpg",
    ""
  ],
  [
    "CL",
    "+56",
    "Chile",
    "تشيلي",
    9,
    11,
    "12300\\d{6}|6\\d{9,10}|[2-9]\\d{8}",
    "0",
    "5123456789",
    "توريس ديل باين",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Torres_del_Paine_y_cuernos_del_Paine%2C_montaje.jpg/330px-Torres_del_Paine_y_cuernos_del_Paine%2C_montaje.jpg",
    ""
  ],
  [
    "CO",
    "+57",
    "Colombia",
    "كولومبيا",
    8,
    11,
    "(?:46|60\\d\\d)\\d{6}|(?:1\\d|[39])\\d{9}",
    "0",
    "5123456789",
    "قرطاجنة",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Museo_Naval_del_Caribe.JPG/330px-Museo_Naval_del_Caribe.JPG",
    ""
  ],
  [
    "CG",
    "+242",
    "Congo - Brazzaville",
    "الكونغو - برازافيل",
    9,
    9,
    "222\\d{6}|(?:0\\d|80)\\d{7}",
    "0",
    "512345678",
    "برازافيل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Les_lieux_de_Brazzaville_03.jpg/330px-Les_lieux_de_Brazzaville_03.jpg",
    ""
  ],
  [
    "CD",
    "+243",
    "Congo - Kinshasa",
    "الكونغو - كينشاسا",
    7,
    10,
    "(?:(?:[189]|5\\d)\\d|2)\\d{7}|[1-68]\\d{6}",
    "0",
    "5123456789",
    "كينشاسا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/La_Gombe%2C_Kinshasa%2C_RDC_%28cropped%29.jpg/330px-La_Gombe%2C_Kinshasa%2C_RDC_%28cropped%29.jpg",
    ""
  ],
  [
    "CR",
    "+506",
    "Costa Rica",
    "كوستاريكا",
    8,
    10,
    "(?:8\\d|90)\\d{8}|(?:[24-8]\\d{3}|3005)\\d{4}",
    "0",
    "5123456789",
    "بركان أرينال",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Arenal_volcano_%2870785p%29_%28cropped%29.jpg/330px-Arenal_volcano_%2870785p%29_%28cropped%29.jpg",
    ""
  ],
  [
    "CI",
    "+225",
    "Côte d’Ivoire",
    "ساحل العاج",
    10,
    10,
    "[02]\\d{9}",
    "0",
    "5123456789",
    "باسيليكا ياموسوكرو",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/0/02/Notre_dame_de_la_paix_yamoussoukro_by_felix_krohn.jpg/330px-Notre_dame_de_la_paix_yamoussoukro_by_felix_krohn.jpg",
    ""
  ],
  [
    "HR",
    "+385",
    "Croatia",
    "كرواتيا",
    6,
    9,
    "(?:[24-69]\\d|3[0-79])\\d{7}|80\\d{5,7}|[1-79]\\d{7}|6\\d{5,6}",
    "0",
    "512345678",
    "دوبروفنيك",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg/330px-The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg",
    ""
  ],
  [
    "CU",
    "+53",
    "Cuba",
    "كوبا",
    6,
    10,
    "(?:[2-7]|8\\d\\d)\\d{7}|[2-47]\\d{6}|[34]\\d{5}",
    "0",
    "5123456789",
    "هافانا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/El_Capitolio_Havana_Cuba.jpg/330px-El_Capitolio_Havana_Cuba.jpg",
    ""
  ],
  [
    "CY",
    "+357",
    "Cyprus",
    "قبرص",
    8,
    8,
    "(?:[279]\\d|[58]0)\\d{6}",
    "0",
    "51234567",
    "صخرة أفروديت",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Roca_de_Afrodita%2C_Chipre%2C_2021-12-10%2C_DD_65.jpg/330px-Roca_de_Afrodita%2C_Chipre%2C_2021-12-10%2C_DD_65.jpg",
    ""
  ],
  [
    "CZ",
    "+420",
    "Czechia",
    "التشيك",
    9,
    12,
    "(?:[2-578]\\d|60)\\d{7}|9\\d{8,11}",
    "0",
    "5123456789",
    "جسر تشارلز",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg/330px-Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg",
    ""
  ],
  [
    "DK",
    "+45",
    "Denmark",
    "الدانمرك",
    8,
    8,
    "[2-9]\\d{7}",
    "0",
    "51234567",
    "نيهافن",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/The_Nyhavn_Canal_3.jpg/330px-The_Nyhavn_Canal_3.jpg",
    ""
  ],
  [
    "DM",
    "+1",
    "Dominica",
    "دومينيكا",
    10,
    10,
    "(?:[58]\\d\\d|767|900)\\d{7}",
    "0",
    "5123456789",
    "دومينيكا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Dominica_Boiling_Lake.jpg/330px-Dominica_Boiling_Lake.jpg",
    ""
  ],
  [
    "DO",
    "+1",
    "Dominican Republic",
    "جمهورية الدومينيكان",
    10,
    10,
    "(?:[58]\\d\\d|900)\\d{7}",
    "0",
    "5123456789",
    "سانتو دومينغو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Club_Med_%28Punta_Cana%29.jpg/330px-Club_Med_%28Punta_Cana%29.jpg",
    ""
  ],
  [
    "EC",
    "+593",
    "Ecuador",
    "الإكوادور",
    8,
    11,
    "1\\d{9,10}|(?:[2-7]|9\\d)\\d{7}",
    "0",
    "5123456789",
    "جزر غالاباغوس",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Lobo_marino_%28Zalophus_californianus_wollebaeki%29%2C_Punta_Pitt%2C_isla_de_San_Crist%C3%B3bal%2C_islas_Gal%C3%A1pagos%2C_Ecuador%2C_2015-07-24%2C_DD_11.JPG/330px-Lobo_marino_%28Zalophus_californianus_wollebaeki%29%2C_Punta_Pitt%2C_isla_de_San_Crist%C3%B3bal%2C_islas_Gal%C3%A1pagos%2C_Ecuador%2C_2015-07-24%2C_DD_11.JPG",
    ""
  ],
  [
    "SV",
    "+503",
    "El Salvador",
    "السلفادور",
    7,
    11,
    "[267]\\d{7}|(?:80\\d|900)\\d{4}(?:\\d{4})?",
    "0",
    "5123456789",
    "سان سلفادور",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Santa_Ana_Volcano.USAF.C-130.1.jpg/330px-Santa_Ana_Volcano.USAF.C-130.1.jpg",
    ""
  ],
  [
    "GQ",
    "+240",
    "Equatorial Guinea",
    "غينيا الاستوائية",
    9,
    9,
    "222\\d{6}|(?:3\\d|55|[89]0)\\d{7}",
    "0",
    "512345678",
    "مالابو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Hotel_de_Federaciones_02.jpg/330px-Hotel_de_Federaciones_02.jpg",
    ""
  ],
  [
    "ER",
    "+291",
    "Eritrea",
    "إريتريا",
    7,
    7,
    "[178]\\d{6}",
    "0",
    "5123456",
    "أسمرة",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Asmara_Montage.png/330px-Asmara_Montage.png",
    ""
  ],
  [
    "EE",
    "+372",
    "Estonia",
    "إستونيا",
    7,
    10,
    "8\\d{9}|[4578]\\d{7}|(?:[3-8]\\d|90)\\d{5}",
    "0",
    "5123456789",
    "تالين",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Raekoja_plats_at_night.jpg/330px-Raekoja_plats_at_night.jpg",
    ""
  ],
  [
    "SZ",
    "+268",
    "Eswatini",
    "إسواتيني",
    8,
    9,
    "0800\\d{4}|(?:[237]\\d|900)\\d{6}",
    "0",
    "512345678",
    "إسواتيني",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Mbabane_%286035476964%29.jpg/330px-Mbabane_%286035476964%29.jpg",
    ""
  ],
  [
    "ET",
    "+251",
    "Ethiopia",
    "إثيوبيا",
    9,
    9,
    "(?:11|[2-579]\\d)\\d{7}",
    "0",
    "512345678",
    "كنائس لاليبيلا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lalibela%2C_san_giorgio%2C_esterno_24.jpg/330px-Lalibela%2C_san_giorgio%2C_esterno_24.jpg",
    ""
  ],
  [
    "FJ",
    "+679",
    "Fiji",
    "فيجي",
    7,
    11,
    "45\\d{5}|(?:0800\\d|[235-9])\\d{6}",
    "0",
    "5123456789",
    "سوفا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Suva%2C_Fiji_77.jpg/330px-Suva%2C_Fiji_77.jpg",
    ""
  ],
  [
    "FI",
    "+358",
    "Finland",
    "فنلندا",
    5,
    12,
    "[1-35689]\\d{4}|7\\d{10,11}|(?:[124-7]\\d|3[0-46-9])\\d{8}|[1-9]\\d{5,8}",
    "0",
    "5123456789",
    "كاتدرائية هلسنكي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Kirkko3.png/330px-Kirkko3.png",
    ""
  ],
  [
    "GA",
    "+241",
    "Gabon",
    "الغابون",
    7,
    8,
    "(?:[067]\\d|11)\\d{6}|[2-7]\\d{6}",
    "0",
    "51234567",
    "ليبرفيل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Libreville_frond_de_mer.jpg/330px-Libreville_frond_de_mer.jpg",
    ""
  ],
  [
    "GM",
    "+220",
    "Gambia",
    "غامبيا",
    7,
    7,
    "[2-9]\\d{6}",
    "0",
    "5123456",
    "بانجول",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Gambia%2C_Banjul%2C_Arch_22.jpg/330px-Gambia%2C_Banjul%2C_Arch_22.jpg",
    ""
  ],
  [
    "GE",
    "+995",
    "Georgia",
    "جورجيا",
    9,
    9,
    "(?:[3-57]\\d\\d|800)\\d{6}",
    "0",
    "512345678",
    "قلعة ناريكالا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Tbilisi_IMG_8846_1920.jpg/330px-Tbilisi_IMG_8846_1920.jpg",
    ""
  ],
  [
    "GH",
    "+233",
    "Ghana",
    "غانا",
    8,
    9,
    "(?:[235]\\d{3}|800)\\d{5}",
    "0",
    "512345678",
    "قوس الاستقلال",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Independence_Arch_Accra_Ghana.jpg/330px-Independence_Arch_Accra_Ghana.jpg",
    ""
  ],
  [
    "GR",
    "+30",
    "Greece",
    "اليونان",
    10,
    12,
    "5005000\\d{3}|8\\d{9,11}|(?:[269]\\d|70)\\d{8}",
    "0",
    "5123456789",
    "البارثينون",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/The_Parthenon_in_Athens.jpg/330px-The_Parthenon_in_Athens.jpg",
    ""
  ],
  [
    "GD",
    "+1",
    "Grenada",
    "غرينادا",
    10,
    10,
    "(?:473|[58]\\d\\d|900)\\d{7}",
    "0",
    "5123456789",
    "سانت جورجز",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/St_Georges_Grenada_Fort_-_panoramio.jpg/330px-St_Georges_Grenada_Fort_-_panoramio.jpg",
    ""
  ],
  [
    "GT",
    "+502",
    "Guatemala",
    "غواتيمالا",
    8,
    11,
    "80\\d{6}|(?:1\\d{3}|[2-7])\\d{7}",
    "0",
    "5123456789",
    "تيكال",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Tikal_3.jpg/330px-Tikal_3.jpg",
    ""
  ],
  [
    "GN",
    "+224",
    "Guinea",
    "غينيا",
    8,
    9,
    "722\\d{6}|(?:3|6\\d)\\d{7}",
    "0",
    "512345678",
    "كوناكري",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Ville_de_Conaky.jpg/330px-Ville_de_Conaky.jpg",
    ""
  ],
  [
    "GW",
    "+245",
    "Guinea-Bissau",
    "غينيا بيساو",
    7,
    9,
    "[49]\\d{8}|4\\d{6}",
    "0",
    "512345678",
    "بيساو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Bissau-Stroossenzeen--w.jpg/330px-Bissau-Stroossenzeen--w.jpg",
    ""
  ],
  [
    "GY",
    "+592",
    "Guyana",
    "غيانا",
    7,
    7,
    "(?:[2-8]\\d{3}|9008)\\d{3}",
    "0",
    "5123456",
    "شلالات كايتور",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/GuyanaKaieteurFalls2004.jpg/330px-GuyanaKaieteurFalls2004.jpg",
    ""
  ],
  [
    "HT",
    "+509",
    "Haiti",
    "هايتي",
    8,
    8,
    "(?:[2-489]\\d|55)\\d{6}",
    "0",
    "51234567",
    "قلعة لافيريير",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Citadelle_Laferri%C3%A8re.jpg/330px-Citadelle_Laferri%C3%A8re.jpg",
    ""
  ],
  [
    "HN",
    "+504",
    "Honduras",
    "هندوراس",
    8,
    11,
    "8\\d{10}|[237-9]\\d{7}",
    "0",
    "5123456789",
    "كوبان",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Copan_sculpture.jpg/330px-Copan_sculpture.jpg",
    ""
  ],
  [
    "HK",
    "+852",
    "Hong Kong SAR China",
    "هونغ كونغ الصينية (منطقة إدارية خاصة)",
    5,
    11,
    "8[0-46-9]\\d{6,7}|9\\d{4,7}|(?:[2-7]|9\\d{3})\\d{7}",
    "0",
    "5123456789",
    "ميناء فيكتوريا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Hong_Kong_Harbour_Night_2019-06-11.jpg/330px-Hong_Kong_Harbour_Night_2019-06-11.jpg",
    ""
  ],
  [
    "HU",
    "+36",
    "Hungary",
    "هنغاريا",
    8,
    9,
    "[235-7]\\d{8}|[1-9]\\d{7}",
    "0",
    "512345678",
    "مبنى البرلمان المجري",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg/330px-Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg",
    ""
  ],
  [
    "IS",
    "+354",
    "Iceland",
    "آيسلندا",
    7,
    9,
    "(?:38\\d|[4-9])\\d{6}",
    "0",
    "512345678",
    "كنيسة هالغريمسكيركيا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Hallgrimskirkja_mai_2026.jpg/330px-Hallgrimskirkja_mai_2026.jpg",
    ""
  ],
  [
    "IR",
    "+98",
    "Iran",
    "إيران",
    4,
    10,
    "[1-9]\\d{9}|(?:[1-8]\\d\\d|9)\\d{3,4}",
    "0",
    "5123456789",
    "برج آزادي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Azadi_Tower_%2829358497718%29.jpg/330px-Azadi_Tower_%2829358497718%29.jpg",
    ""
  ],
  [
    "IE",
    "+353",
    "Ireland",
    "أيرلندا",
    7,
    10,
    "(?:1\\d|[2569])\\d{6,8}|4\\d{6,9}|7\\d{8}|8\\d{8,9}",
    "0",
    "5123456789",
    "منحدرات موهير",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Cliffs-Of-Moher-OBriens-From-South.JPG/330px-Cliffs-Of-Moher-OBriens-From-South.JPG",
    ""
  ],
  [
    "IL",
    "+972",
    "Israel",
    "إسرائيل",
    7,
    12,
    "1\\d{6}(?:\\d{3,5})?|[57]\\d{8}|[1-489]\\d{7}",
    "0",
    "5123456789",
    "إسرائيل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Dome_of_the_Rock_seen_from_the_Mount_of_Olives_%2812395649153%29_%28cropped%29.jpg/330px-Dome_of_the_Rock_seen_from_the_Mount_of_Olives_%2812395649153%29_%28cropped%29.jpg",
    ""
  ],
  [
    "JM",
    "+1",
    "Jamaica",
    "جامايكا",
    10,
    10,
    "(?:[58]\\d\\d|658|900)\\d{7}",
    "0",
    "5123456789",
    "جامايكا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/JM_Blue_Mountain_Peak_1010_%2878%29_%2817049629637%29.jpg/330px-JM_Blue_Mountain_Peak_1010_%2878%29_%2817049629637%29.jpg",
    ""
  ],
  [
    "KZ",
    "+7",
    "Kazakhstan",
    "كازاخستان",
    10,
    14,
    "(?:33622|8\\d{8})\\d{5}|[78]\\d{9}",
    "0",
    "5123456789",
    "برج بايتيريك",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/6/66/Central_Downtown_Astana_2.jpg/330px-Central_Downtown_Astana_2.jpg",
    ""
  ],
  [
    "KE",
    "+254",
    "Kenya",
    "كينيا",
    7,
    10,
    "(?:[17]\\d\\d|900)\\d{6}|(?:2|80)0\\d{6,7}|[4-6]\\d{6,8}",
    "0",
    "5123456789",
    "جبل كينيا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/MtKenya.jpg/330px-MtKenya.jpg",
    ""
  ],
  [
    "KI",
    "+686",
    "Kiribati",
    "كيريباتي",
    5,
    8,
    "(?:[37]\\d|6[0-79])\\d{6}|(?:[2-48]\\d|50)\\d{3}",
    "0",
    "51234567",
    "كيريباتي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/South_Tarawa_from_the_air.jpg/330px-South_Tarawa_from_the_air.jpg",
    ""
  ],
  [
    "KG",
    "+996",
    "Kyrgyzstan",
    "قيرغيزستان",
    9,
    10,
    "8\\d{9}|[235-9]\\d{8}",
    "0",
    "5123456789",
    "بحيرة إيسيك كول",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Issykkul_plyag.jpg/330px-Issykkul_plyag.jpg",
    ""
  ],
  [
    "LA",
    "+856",
    "Laos",
    "لاوس",
    8,
    10,
    "[23]\\d{9}|3\\d{8}|(?:[235-8]\\d|41)\\d{6}",
    "0",
    "5123456789",
    "فا ذات لوانغ",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Pha_That_Luang%2C_July_2023.jpg/330px-Pha_That_Luang%2C_July_2023.jpg",
    ""
  ],
  [
    "LV",
    "+371",
    "Latvia",
    "لاتفيا",
    8,
    8,
    "(?:[268]\\d|90)\\d{6}",
    "0",
    "51234567",
    "ريغا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Riga_%2833844464828%29.jpg/330px-Riga_%2833844464828%29.jpg",
    ""
  ],
  [
    "LS",
    "+266",
    "Lesotho",
    "ليسوتو",
    8,
    8,
    "(?:[256]\\d\\d|800)\\d{5}",
    "0",
    "51234567",
    "ليسوتو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/685_Thaba_Bosiu.jpg/330px-685_Thaba_Bosiu.jpg",
    ""
  ],
  [
    "LR",
    "+231",
    "Liberia",
    "ليبيريا",
    7,
    9,
    "(?:[245]\\d|33|77|88)\\d{7}|(?:2\\d|[4-6])\\d{6}",
    "0",
    "512345678",
    "مونروفيا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Liberia%2C_Africa_-_panoramio_%28256%29.jpg/330px-Liberia%2C_Africa_-_panoramio_%28256%29.jpg",
    ""
  ],
  [
    "LI",
    "+423",
    "Liechtenstein",
    "ليختنشتاين",
    7,
    9,
    "[68]\\d{8}|(?:[2378]\\d|90)\\d{5}",
    "0",
    "512345678",
    "قلعة فادوتس",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Liechtenstein_asv2022-10_img22_Vaduz_Schloss.jpg/330px-Liechtenstein_asv2022-10_img22_Vaduz_Schloss.jpg",
    ""
  ],
  [
    "LT",
    "+370",
    "Lithuania",
    "ليتوانيا",
    8,
    8,
    "(?:[3469]\\d|52|[78]0)\\d{6}",
    "0",
    "51234567",
    "قلعة تراكاي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Traku_pilis_by_Augustas_Didzgalvis.jpg/330px-Traku_pilis_by_Augustas_Didzgalvis.jpg",
    ""
  ],
  [
    "LU",
    "+352",
    "Luxembourg",
    "لوكسمبورغ",
    4,
    11,
    "35[013-9]\\d{4,8}|6\\d{8}|35\\d{2,4}|(?:[2457-9]\\d|3[0-46-9])\\d{2,9}",
    "0",
    "5123456789",
    "مدينة لوكسمبورغ",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Luxembourg_City_Night_Wikimedia_Commons.jpg/330px-Luxembourg_City_Night_Wikimedia_Commons.jpg",
    ""
  ],
  [
    "MO",
    "+853",
    "Macao SAR China",
    "منطقة ماكاو الإدارية الخاصة",
    7,
    8,
    "0800\\d{3}|(?:28|[68]\\d)\\d{6}",
    "0",
    "51234567",
    "أطلال سانت بول",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/%E5%A4%A7%E4%B8%89%E5%B7%B4%E7%89%8C%E5%9D%8A.jpg/330px-%E5%A4%A7%E4%B8%89%E5%B7%B4%E7%89%8C%E5%9D%8A.jpg",
    ""
  ],
  [
    "MG",
    "+261",
    "Madagascar",
    "مدغشقر",
    9,
    9,
    "[23]\\d{8}",
    "0",
    "512345678",
    "جادة الباوباب",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Adansonia_grandidieri_Pat_Hooper.jpg/330px-Adansonia_grandidieri_Pat_Hooper.jpg",
    ""
  ],
  [
    "MW",
    "+265",
    "Malawi",
    "ملاوي",
    7,
    9,
    "(?:[1289]\\d|31|77)\\d{7}|1\\d{6}",
    "0",
    "512345678",
    "بحيرة ملاوي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Lake_Malawi_seen_from_orbit.jpg/330px-Lake_Malawi_seen_from_orbit.jpg",
    ""
  ],
  [
    "MV",
    "+960",
    "Maldives",
    "جزر المالديف",
    7,
    10,
    "(?:800|9[0-57-9]\\d)\\d{7}|[34679]\\d{6}",
    "0",
    "5123456789",
    "ماليه",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Mal%C3%A9.jpg/330px-Mal%C3%A9.jpg",
    ""
  ],
  [
    "ML",
    "+223",
    "Mali",
    "مالي",
    8,
    8,
    "[24-9]\\d{7}",
    "0",
    "51234567",
    "الجامع الكبير في جينيه",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Djenne_great_mud_mosque.jpg/330px-Djenne_great_mud_mosque.jpg",
    ""
  ],
  [
    "MT",
    "+356",
    "Malta",
    "مالطا",
    8,
    8,
    "3550\\d{4}|(?:[2579]\\d\\d|800)\\d{5}",
    "0",
    "51234567",
    "فاليتا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/St_Sebastian_Curtain_%28cropped%29.jpg/330px-St_Sebastian_Curtain_%28cropped%29.jpg",
    ""
  ],
  [
    "MH",
    "+692",
    "Marshall Islands",
    "جزر مارشال",
    7,
    7,
    "329\\d{4}|(?:[256]\\d|45)\\d{5}",
    "0",
    "5123456",
    "ماجورو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Eneko_Islet_02.JPG/330px-Eneko_Islet_02.JPG",
    ""
  ],
  [
    "MU",
    "+230",
    "Mauritius",
    "موريشيوس",
    7,
    10,
    "(?:[57]|8\\d\\d)\\d{7}|[2-468]\\d{6}",
    "0",
    "5123456789",
    "لو مورن برابانت",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Le_Morne_Peninsula_in_Mauritius_%2853697779236%29.jpg/330px-Le_Morne_Peninsula_in_Mauritius_%2853697779236%29.jpg",
    ""
  ],
  [
    "FM",
    "+691",
    "Micronesia",
    "ميكرونيزيا",
    7,
    7,
    "(?:[39]\\d\\d|820)\\d{4}",
    "0",
    "5123456",
    "نان مادول",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Nan_madol.jpg/330px-Nan_madol.jpg",
    ""
  ],
  [
    "MD",
    "+373",
    "Moldova",
    "مولدوفا",
    8,
    8,
    "(?:[235-7]\\d|[89]0)\\d{6}",
    "0",
    "51234567",
    "كيشيناو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Consiliul_Municipal_Chi%C8%99in%C4%83u_%28cropped%29.jpg/330px-Consiliul_Municipal_Chi%C8%99in%C4%83u_%28cropped%29.jpg",
    ""
  ],
  [
    "MC",
    "+377",
    "Monaco",
    "موناكو",
    8,
    9,
    "(?:[3489]|6\\d)\\d{7}",
    "0",
    "512345678",
    "مونت كارلو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Panorama_von_Monaco-La_Turbie.jpg/330px-Panorama_von_Monaco-La_Turbie.jpg",
    ""
  ],
  [
    "MN",
    "+976",
    "Mongolia",
    "منغوليا",
    8,
    10,
    "[12]\\d{7,9}|[5-9]\\d{7}",
    "0",
    "5123456789",
    "أولان باتور",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Genghis_Khan_Equestrian_Statue%2C_photo_by_Vaiz_Ha.jpg/330px-Genghis_Khan_Equestrian_Statue%2C_photo_by_Vaiz_Ha.jpg",
    ""
  ],
  [
    "ME",
    "+382",
    "Montenegro",
    "الجبل الأسود",
    8,
    9,
    "(?:20|[3-79]\\d)\\d{6}|80\\d{6,7}",
    "0",
    "512345678",
    "خليج كوتور",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Kotor_aerial_1.jpg/330px-Kotor_aerial_1.jpg",
    ""
  ],
  [
    "MZ",
    "+258",
    "Mozambique",
    "موزمبيق",
    8,
    9,
    "(?:2|8\\d)\\d{7}",
    "0",
    "512345678",
    "مابوتو",
    "https://upload.wikimedia.org/wikipedia/commons/3/36/Maputo_seen_from_southeast_-_October_2006_%28cropped%29.jpg",
    ""
  ],
  [
    "MM",
    "+95",
    "Myanmar (Burma)",
    "ميانمار (بورما)",
    6,
    10,
    "1\\d{5,7}|95\\d{6}|(?:[4-7]|9[0-46-9])\\d{6,8}|(?:2|8\\d)\\d{5,8}",
    "0",
    "5123456789",
    "معبد شويداغون",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Shwedagon_Pagoda_2017.jpg/330px-Shwedagon_Pagoda_2017.jpg",
    ""
  ],
  [
    "NA",
    "+264",
    "Namibia",
    "ناميبيا",
    8,
    9,
    "[68]\\d{7,8}",
    "0",
    "512345678",
    "كثبان سوسوسفلي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Christ_Church_in_Windhoek%2C_Namibia.jpg/330px-Christ_Church_in_Windhoek%2C_Namibia.jpg",
    ""
  ],
  [
    "NR",
    "+674",
    "Nauru",
    "ناورو",
    7,
    7,
    "(?:444|(?:55|8\\d)\\d|666)\\d{4}",
    "0",
    "5123456",
    "ناورو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Parliament_%2815403802091%29.jpg/330px-Parliament_%2815403802091%29.jpg",
    ""
  ],
  [
    "NP",
    "+977",
    "Nepal",
    "نيبال",
    8,
    11,
    "(?:1\\d|9)\\d{9}|[1-9]\\d{7}",
    "0",
    "5123456789",
    "جبل إيفرست",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Mt._Everest_from_Gokyo_Ri_November_5%2C_2012.jpg/330px-Mt._Everest_from_Gokyo_Ri_November_5%2C_2012.jpg",
    ""
  ],
  [
    "NL",
    "+31",
    "Netherlands",
    "هولندا",
    5,
    11,
    "(?:[124-7]\\d\\d|3(?:[02-9]\\d|1[0-8]))\\d{6}|8\\d{6,9}|9\\d{6,10}|1\\d{4,5}",
    "0",
    "5123456789",
    "طواحين كيندردايك",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/KinderdijkMolens02.jpg/330px-KinderdijkMolens02.jpg",
    ""
  ],
  [
    "NZ",
    "+64",
    "New Zealand",
    "نيوزيلندا",
    5,
    10,
    "[1289]\\d{9}|50\\d{5}(?:\\d{2,3})?|[27-9]\\d{7,8}|(?:[34]\\d|6[0-35-9])\\d{6}|8\\d{4,6}",
    "0",
    "5123456789",
    "ميلفورد ساوند",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Milford_Sound_%28New_Zealand%29.JPG/330px-Milford_Sound_%28New_Zealand%29.JPG",
    ""
  ],
  [
    "NI",
    "+505",
    "Nicaragua",
    "نيكاراغوا",
    8,
    8,
    "(?:1800|[25-8]\\d{3})\\d{4}",
    "0",
    "51234567",
    "غرناطة نيكاراغوا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Nicaragua_2017-03-15_%2833978834325%29.jpg/330px-Nicaragua_2017-03-15_%2833978834325%29.jpg",
    ""
  ],
  [
    "NE",
    "+227",
    "Niger",
    "النيجر",
    8,
    8,
    "[027-9]\\d{7}",
    "0",
    "51234567",
    "أغاديس",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/1997_277-16A_Agadez_hotel.jpg/330px-1997_277-16A_Agadez_hotel.jpg",
    ""
  ],
  [
    "NG",
    "+234",
    "Nigeria",
    "نيجيريا",
    8,
    14,
    "38\\d{6}|[78]\\d{9,13}|(?:20|9\\d)\\d{8}",
    "0",
    "5123456789",
    "صخرة زوما",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Zuma_Rock.jpg/330px-Zuma_Rock.jpg",
    ""
  ],
  [
    "KP",
    "+850",
    "North Korea",
    "كوريا الشمالية",
    8,
    10,
    "85\\d{6}|(?:19\\d|[2-7])\\d{7}",
    "0",
    "5123456789",
    "برج جوتشي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Tower_of_Juche_Idea%2C_Pyongyang%2C_North_Korea_%282909246855%29.jpg/330px-Tower_of_Juche_Idea%2C_Pyongyang%2C_North_Korea_%282909246855%29.jpg",
    ""
  ],
  [
    "MK",
    "+389",
    "North Macedonia",
    "مقدونيا الشمالية",
    8,
    8,
    "[2-578]\\d{7}",
    "0",
    "51234567",
    "بحيرة أوهريد",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Lake_Ohrid%2C_Macedonia-Albania_viewed_from_a_NASA_satellite.jpg/330px-Lake_Ohrid%2C_Macedonia-Albania_viewed_from_a_NASA_satellite.jpg",
    ""
  ],
  [
    "NO",
    "+47",
    "Norway",
    "النرويج",
    5,
    8,
    "(?:0|[2-9]\\d{3})\\d{4}",
    "0",
    "51234567",
    "مضيق غيرانغر",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Geirangerfjord_.jpg/330px-Geirangerfjord_.jpg",
    ""
  ],
  [
    "PW",
    "+680",
    "Palau",
    "بالاو",
    7,
    7,
    "(?:[24-8]\\d\\d|345|900)\\d{4}",
    "0",
    "5123456",
    "بالاو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Ngerukewid-2016-aerial-view-Luka-Peternel.jpg/330px-Ngerukewid-2016-aerial-view-Luka-Peternel.jpg",
    ""
  ],
  [
    "PA",
    "+507",
    "Panama",
    "بنما",
    7,
    11,
    "(?:00800|8\\d{3})\\d{6}|[68]\\d{7}|[1-57-9]\\d{6}",
    "0",
    "5123456789",
    "قناة بنما",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/US_Navy_080813-N-6266K-036_American_and_Panamanian_security_forces_practice_water_steering_and_maneuvering-edit.jpg/330px-US_Navy_080813-N-6266K-036_American_and_Panamanian_security_forces_practice_water_steering_and_maneuvering-edit.jpg",
    ""
  ],
  [
    "PG",
    "+675",
    "Papua New Guinea",
    "بابوا غينيا الجديدة",
    7,
    8,
    "(?:180|[78]\\d{3})\\d{4}|(?:[2-589]\\d|64)\\d{5}",
    "0",
    "51234567",
    "بورت مورسبي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Port_Moresby_Town2_Mschlauch.jpg/330px-Port_Moresby_Town2_Mschlauch.jpg",
    ""
  ],
  [
    "PY",
    "+595",
    "Paraguay",
    "باراغواي",
    6,
    11,
    "59\\d{4,6}|9\\d{5,10}|(?:[2-46-8]\\d|5[0-8])\\d{4,7}",
    "0",
    "5123456789",
    "أسونسيون",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Itaipu_geral.jpg/330px-Itaipu_geral.jpg",
    ""
  ],
  [
    "PE",
    "+51",
    "Peru",
    "بيرو",
    8,
    9,
    "(?:[14-8]|9\\d)\\d{7}",
    "0",
    "512345678",
    "ماتشو بيتشو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/330px-Machu_Picchu%2C_2023_%28012%29.jpg",
    ""
  ],
  [
    "PH",
    "+63",
    "Philippines",
    "الفلبين",
    6,
    13,
    "(?:[2-7]|9\\d)\\d{8}|2\\d{5}|(?:1800|8)\\d{7,9}",
    "0",
    "5123456789",
    "بركان مايون",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Mount_Mayon_Cagsawa_field_view_close-up_%28Busay%2C_Daraga%2C_Albay%3B_04-21-2023%29.jpg/330px-Mount_Mayon_Cagsawa_field_view_close-up_%28Busay%2C_Daraga%2C_Albay%3B_04-21-2023%29.jpg",
    ""
  ],
  [
    "PL",
    "+48",
    "Poland",
    "بولندا",
    6,
    10,
    "(?:6|8\\d\\d)\\d{7}|[1-9]\\d{6}(?:\\d{2})?|[26]\\d{5}",
    "0",
    "5123456789",
    "قلعة فافل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Wawel_%284%29.jpg/330px-Wawel_%284%29.jpg",
    ""
  ],
  [
    "PT",
    "+351",
    "Portugal",
    "البرتغال",
    9,
    9,
    "1693\\d{5}|(?:[26-9]\\d|30)\\d{7}",
    "0",
    "512345678",
    "برج بيليم",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/330px-Torre_Bel%C3%A9m_April_2009-4a.jpg",
    ""
  ],
  [
    "PR",
    "+1",
    "Puerto Rico",
    "بورتوريكو",
    10,
    10,
    "(?:[589]\\d\\d|787)\\d{7}",
    "0",
    "5123456789",
    "سان خوان",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Castillo_San_Felipe_Del_Morro_%2816869927311%29.jpg/330px-Castillo_San_Felipe_Del_Morro_%2816869927311%29.jpg",
    ""
  ],
  [
    "RO",
    "+40",
    "Romania",
    "رومانيا",
    6,
    9,
    "(?:[236-8]\\d|90)\\d{7}|[23]\\d{5}",
    "0",
    "512345678",
    "قلعة بران",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Castelul_Bran2.jpg/330px-Castelul_Bran2.jpg",
    ""
  ],
  [
    "RW",
    "+250",
    "Rwanda",
    "رواندا",
    8,
    9,
    "(?:06|[27]\\d\\d|[89]00)\\d{6}",
    "0",
    "512345678",
    "كيغالي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/High_Angle_View_Of_Kigali_City_Street_on_November_29%2C_2018._Emmanuel_Kwizera.jpg/330px-High_Angle_View_Of_Kigali_City_Street_on_November_29%2C_2018._Emmanuel_Kwizera.jpg",
    ""
  ],
  [
    "WS",
    "+685",
    "Samoa",
    "ساموا",
    5,
    10,
    "(?:[2-6]|8\\d{5})\\d{4}|[78]\\d{6}|[68]\\d{5}",
    "0",
    "5123456789",
    "ساموا",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/a/a8/WS-apia-regierg.jpg/330px-WS-apia-regierg.jpg",
    ""
  ],
  [
    "SM",
    "+378",
    "San Marino",
    "سان مارينو",
    8,
    10,
    "(?:0549|[5-7]\\d)\\d{6}",
    "0",
    "5123456789",
    "أبراج سان مارينو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/View_of_Mount_Titano_-_San_Marino.jpg/330px-View_of_Mount_Titano_-_San_Marino.jpg",
    ""
  ],
  [
    "ST",
    "+239",
    "São Tomé & Príncipe",
    "ساو تومي وبرينسيبي",
    7,
    7,
    "(?:22|9\\d)\\d{5}",
    "0",
    "5123456",
    "ساو تومي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/2012SaoTome-8_%288042889363%29.jpg/330px-2012SaoTome-8_%288042889363%29.jpg",
    ""
  ],
  [
    "SN",
    "+221",
    "Senegal",
    "السنغال",
    9,
    9,
    "(?:[378]\\d|93)\\d{7}",
    "0",
    "512345678",
    "نصب النهضة الأفريقية",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/0/0c/Monument_de_la_Renaissance_africaine_%28cropped%29.JPG/330px-Monument_de_la_Renaissance_africaine_%28cropped%29.JPG",
    ""
  ],
  [
    "RS",
    "+381",
    "Serbia",
    "صربيا",
    6,
    12,
    "38[02-9]\\d{6,9}|6\\d{7,9}|90\\d{4,8}|38\\d{5,6}|(?:7\\d\\d|800)\\d{3,9}|(?:[12]\\d|3[0-79])\\d{5,10}",
    "0",
    "5123456789",
    "قلعة بلغراد",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/P037152-661920_-_Belgrade_fortress_stand_at_the_downtown_of_Belgrade.jpg/330px-P037152-661920_-_Belgrade_fortress_stand_at_the_downtown_of_Belgrade.jpg",
    ""
  ],
  [
    "SC",
    "+248",
    "Seychelles",
    "سيشل",
    7,
    7,
    "(?:[2489]\\d|64)\\d{5}",
    "0",
    "5123456",
    "سيشل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/La_Digue_asv2024-10_img22_Union_Estate.jpg/330px-La_Digue_asv2024-10_img22_Union_Estate.jpg",
    ""
  ],
  [
    "SL",
    "+232",
    "Sierra Leone",
    "سيراليون",
    8,
    8,
    "(?:[237-9]\\d|66)\\d{6}",
    "0",
    "51234567",
    "فريتاون",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Freetown-aerialview.jpg/330px-Freetown-aerialview.jpg",
    ""
  ],
  [
    "SK",
    "+421",
    "Slovakia",
    "سلوفاكيا",
    6,
    9,
    "[2-689]\\d{8}|[2-59]\\d{6}|[2-5]\\d{5}",
    "0",
    "512345678",
    "قلعة براتيسلافا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Bratislava_-_Burg_%28b%29.JPG/330px-Bratislava_-_Burg_%28b%29.JPG",
    ""
  ],
  [
    "SI",
    "+386",
    "Slovenia",
    "سلوفينيا",
    5,
    8,
    "[1-7]\\d{7}|8\\d{4,7}|90\\d{4,6}",
    "0",
    "51234567",
    "بحيرة بليد",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Lake_Bled_from_the_Mountain.jpg/330px-Lake_Bled_from_the_Mountain.jpg",
    ""
  ],
  [
    "SB",
    "+677",
    "Solomon Islands",
    "جزر سليمان",
    5,
    7,
    "[6-9]\\d{6}|[1-6]\\d{4}",
    "0",
    "5123456",
    "هونيارا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Honiara_View.jpg/330px-Honiara_View.jpg",
    ""
  ],
  [
    "ZA",
    "+27",
    "South Africa",
    "جنوب أفريقيا",
    5,
    10,
    "[1-79]\\d{8}|8\\d{4,9}",
    "0",
    "5123456789",
    "جبل الطاولة",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Table_Mountain_DanieVDM.jpg/330px-Table_Mountain_DanieVDM.jpg",
    ""
  ],
  [
    "SS",
    "+211",
    "South Sudan",
    "جنوب السودان",
    9,
    9,
    "[19]\\d{8}",
    "0",
    "512345678",
    "جوبا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/John_Garang_Mausoleum_Square_in_Juba.JPG/330px-John_Garang_Mausoleum_Square_in_Juba.JPG",
    ""
  ],
  [
    "LK",
    "+94",
    "Sri Lanka",
    "سريلانكا",
    9,
    9,
    "[1-9]\\d{8}",
    "0",
    "512345678",
    "قلعة سيجيريا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/330px-Sigiriya_%28141688197%29.jpeg",
    ""
  ],
  [
    "KN",
    "+1",
    "St. Kitts & Nevis",
    "سانت كيتس ونيفيس",
    10,
    10,
    "(?:[58]\\d\\d|900)\\d{7}",
    "0",
    "5123456789",
    "سانت كيتس",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/BrimstoneHill01.jpg/330px-BrimstoneHill01.jpg",
    ""
  ],
  [
    "LC",
    "+1",
    "St. Lucia",
    "سانت لوسيا",
    10,
    10,
    "(?:[58]\\d\\d|758|900)\\d{7}",
    "0",
    "5123456789",
    "بيتونز",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Pitons-aerial.jpg/330px-Pitons-aerial.jpg",
    ""
  ],
  [
    "VC",
    "+1",
    "St. Vincent & Grenadines",
    "سانت فنسنت وجزر غرينادين",
    10,
    10,
    "(?:[58]\\d\\d|784|900)\\d{7}",
    "0",
    "5123456789",
    "سانت فينسنت",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Soufriere.jpg/330px-Soufriere.jpg",
    ""
  ],
  [
    "SR",
    "+597",
    "Suriname",
    "سورينام",
    6,
    7,
    "(?:[2-5]|68|[78]\\d)\\d{5}",
    "0",
    "5123456",
    "باراماريبو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Paramaribo_city_collage.png/330px-Paramaribo_city_collage.png",
    ""
  ],
  [
    "SE",
    "+46",
    "Sweden",
    "السويد",
    6,
    12,
    "(?:[26]\\d\\d|9)\\d{9}|[1-9]\\d{8}|[1-689]\\d{7}|[1-4689]\\d{6}|2\\d{5}",
    "0",
    "5123456789",
    "غاملستان ستوكهولم",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Gamla_stan_September_2014_01.jpg/330px-Gamla_stan_September_2014_01.jpg",
    ""
  ],
  [
    "CH",
    "+41",
    "Switzerland",
    "سويسرا",
    9,
    12,
    "8\\d{11}|[2-9]\\d{8}",
    "0",
    "5123456789",
    "ماترهورن",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Matterhorn_from_Domh%C3%BCtte_-_2.jpg/330px-Matterhorn_from_Domh%C3%BCtte_-_2.jpg",
    ""
  ],
  [
    "TW",
    "+886",
    "Taiwan",
    "تايوان",
    7,
    11,
    "[2-689]\\d{8}|7\\d{9,10}|[2-8]\\d{7}|2\\d{6}",
    "0",
    "5123456789",
    "تايبيه 101",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Taipei_101_from_Xiangshan_20260927_%28cropped%29.jpg/500px-Taipei_101_from_Xiangshan_20260927_%28cropped%29.jpg",
    ""
  ],
  [
    "TJ",
    "+992",
    "Tajikistan",
    "طاجيكستان",
    9,
    9,
    "[0-57-9]\\d{8}",
    "0",
    "512345678",
    "دوشنبه",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Panorama_with_buildings%2C_Dushanbe.jpg/330px-Panorama_with_buildings%2C_Dushanbe.jpg",
    ""
  ],
  [
    "TZ",
    "+255",
    "Tanzania",
    "تنزانيا",
    9,
    9,
    "(?:[25-8]\\d|41|90)\\d{7}",
    "0",
    "512345678",
    "جبل كليمنجارو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Kilimanjaro_from_Amboseli.jpg/330px-Kilimanjaro_from_Amboseli.jpg",
    ""
  ],
  [
    "TH",
    "+66",
    "Thailand",
    "تايلاند",
    8,
    13,
    "(?:001800|[2-57]|[689]\\d)\\d{7}|1\\d{7,9}",
    "0",
    "5123456789",
    "معبد وات أرون",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg/330px-%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg",
    ""
  ],
  [
    "TL",
    "+670",
    "Timor-Leste",
    "تيمور - ليشتي",
    7,
    8,
    "7\\d{7}|(?:[2-47]\\d|[89]0)\\d{5}",
    "0",
    "51234567",
    "ديلي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Christ_Dili.jpg/330px-Christ_Dili.jpg",
    ""
  ],
  [
    "TG",
    "+228",
    "Togo",
    "توغو",
    8,
    8,
    "[279]\\d{7}",
    "0",
    "51234567",
    "لومي",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/C%E2%80%99est_Lom%C3%A9.jpg/330px-C%E2%80%99est_Lom%C3%A9.jpg",
    ""
  ],
  [
    "TO",
    "+676",
    "Tonga",
    "تونغا",
    5,
    7,
    "(?:0800|(?:[5-8]\\d\\d|999)\\d)\\d{3}|[2-8]\\d{4}",
    "0",
    "5123456",
    "تونغا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Ha%CA%BBamonga.jpg/330px-Ha%CA%BBamonga.jpg",
    ""
  ],
  [
    "TT",
    "+1",
    "Trinidad & Tobago",
    "ترينيداد وتوباغو",
    10,
    10,
    "(?:[58]\\d\\d|900)\\d{7}",
    "0",
    "5123456789",
    "بورت أوف سبين",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/POS_at_night_Skyline.jpg/330px-POS_at_night_Skyline.jpg",
    ""
  ],
  [
    "TM",
    "+993",
    "Turkmenistan",
    "تركمانستان",
    8,
    8,
    "(?:[1-6]\\d|71)\\d{6}",
    "0",
    "51234567",
    "عشق آباد",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/View_of_Ashgabat_%2842376779291%29.jpg/330px-View_of_Ashgabat_%2842376779291%29.jpg",
    ""
  ],
  [
    "TV",
    "+688",
    "Tuvalu",
    "توفالو",
    5,
    7,
    "(?:2|7\\d\\d|90)\\d{4}",
    "0",
    "5123456",
    "توفالو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Funafuti_airport_-_Fiji_Airways.jpg/330px-Funafuti_airport_-_Fiji_Airways.jpg",
    ""
  ],
  [
    "UG",
    "+256",
    "Uganda",
    "أوغندا",
    9,
    9,
    "800\\d{6}|(?:[29]0|[347]\\d)\\d{7}",
    "0",
    "512345678",
    "منبع النيل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Beautiful_nature_along_Nile_River_01.jpg/330px-Beautiful_nature_along_Nile_River_01.jpg",
    ""
  ],
  [
    "UA",
    "+380",
    "Ukraine",
    "أوكرانيا",
    9,
    10,
    "[89]\\d{9}|[3-9]\\d{8}",
    "0",
    "5123456789",
    "كاتدرائية القديسة صوفيا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/80-391-0151_Kyiv_St.Sophia%27s_Cathedral_RB_18_2_%28cropped%29.jpg/330px-80-391-0151_Kyiv_St.Sophia%27s_Cathedral_RB_18_2_%28cropped%29.jpg",
    ""
  ],
  [
    "UY",
    "+598",
    "Uruguay",
    "أورغواي",
    6,
    13,
    "0004\\d{2,9}|[1249]\\d{7}|(?:[49]\\d|80)\\d{5}",
    "0",
    "5123456789",
    "مونتيفيديو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/PALACIO_LEGISLATIVO_01.JPG/330px-PALACIO_LEGISLATIVO_01.JPG",
    ""
  ],
  [
    "UZ",
    "+998",
    "Uzbekistan",
    "أوزبكستان",
    9,
    9,
    "(?:20|33|[5-79]\\d|88)\\d{7}",
    "0",
    "512345678",
    "ساحة ريغستان",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/RegistanSquare_Samarkand.jpg/330px-RegistanSquare_Samarkand.jpg",
    ""
  ],
  [
    "VU",
    "+678",
    "Vanuatu",
    "فانواتو",
    5,
    7,
    "[57-9]\\d{6}|(?:[238]\\d|48)\\d{3}",
    "0",
    "5123456",
    "فانواتو",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Port_Vila_aerial.jpg/330px-Port_Vila_aerial.jpg",
    ""
  ],
  [
    "VA",
    "+39",
    "Vatican City",
    "الفاتيكان",
    6,
    12,
    "0\\d{5,10}|3[0-8]\\d{7,10}|55\\d{8}|8\\d{5}(?:\\d{2,4})?|(?:1\\d|39)\\d{7,8}",
    "0",
    "5123456789",
    "ساحة القديس بطرس",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg/330px-Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg",
    ""
  ],
  [
    "VE",
    "+58",
    "Venezuela",
    "فنزويلا",
    10,
    10,
    "[68]00\\d{7}|(?:[24]\\d|[59]0)\\d{8}",
    "0",
    "5123456789",
    "شلالات آنجل",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/SaltoAngel1.jpg/330px-SaltoAngel1.jpg",
    ""
  ],
  [
    "VN",
    "+84",
    "Vietnam",
    "فيتنام",
    7,
    10,
    "[12]\\d{9}|[135-9]\\d{8}|[16]\\d{7}|[16-8]\\d{6}",
    "0",
    "5123456789",
    "خليج ها لونغ",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Ha_Long_Bay_in_2019.jpg/330px-Ha_Long_Bay_in_2019.jpg",
    ""
  ],
  [
    "ZM",
    "+260",
    "Zambia",
    "زامبيا",
    9,
    9,
    "800\\d{6}|(?:21|63|[79]\\d)\\d{7}",
    "0",
    "512345678",
    "شلالات فيكتوريا",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg/330px-Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg",
    ""
  ],
  [
    "ZW",
    "+263",
    "Zimbabwe",
    "زيمبابوي",
    5,
    10,
    "2(?:[0-57-9]\\d{6,8}|6[0-24-9]\\d{6,7})|[38]\\d{9}|[35-8]\\d{8}|[3-6]\\d{7}|[1-689]\\d{6}|[1-3569]\\d{5}|[1356]\\d{4}",
    "0",
    "5123456789",
    "زيمبابوي العظمى",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg/330px-Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg",
    ""
  ]
];

export const GLOBAL_COUNTRIES: IntlCountry[] = RAW_COUNTRIES.map(
  ([cc, dial, nameEn, nameAr, minLen, maxLen, pat, trunk, sample, landTitle, img, aliases]) => ({
    cc, dial, nameEn, nameAr, minLen, maxLen, pat, trunk, sample, landTitle, img, aliases
  })
);

const COUNTRY_MAP = new Map<string, IntlCountry>(GLOBAL_COUNTRIES.map(c => [c.cc, c]));

export function getCountryByCc(cc?: string): IntlCountry {
  return (cc && COUNTRY_MAP.get(String(cc).toUpperCase())) || GLOBAL_COUNTRIES[0];
}

export function ccToFlag(cc: string): string {
  const u = String(cc || 'EG').toUpperCase();
  if (u.length !== 2) return '🌍';
  return String.fromCodePoint(0x1F1E6 + u.charCodeAt(0) - 65, 0x1F1E6 + u.charCodeAt(1) - 65);
}

export function localizedCountryName(c: IntlCountry, langCode: string): string {
  if (langCode === 'ar') return c.nameAr || c.nameEn;
  try {
    const DN = (Intl as any).DisplayNames;
    const dn = DN ? new DN([langCode === 'zh' ? 'zh-Hans' : langCode], { type: 'region' }) : null;
    const out = dn ? dn.of(c.cc) : '';
    if (out && out !== c.cc) return out;
  } catch {}
  return c.nameEn;
}

export function detectDefaultCountry(): IntlCountry {
  try {
    const tz = String((Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || '').toLowerCase();
    const tzMap: Record<string, string> = {
      'africa/cairo': 'EG', 'asia/riyadh': 'SA', 'asia/dubai': 'AE', 'asia/kuwait': 'KW',
      'asia/qatar': 'QA', 'asia/bahrain': 'BH', 'asia/muscat': 'OM', 'asia/amman': 'JO',
      'asia/beirut': 'LB', 'asia/baghdad': 'IQ', 'africa/tunis': 'TN', 'africa/algiers': 'DZ',
      'africa/casablanca': 'MA', 'africa/khartoum': 'SD', 'africa/tripoli': 'LY',
      'europe/istanbul': 'TR', 'europe/berlin': 'DE', 'europe/paris': 'FR', 'europe/madrid': 'ES',
      'europe/rome': 'IT', 'europe/london': 'GB', 'europe/moscow': 'RU', 'asia/shanghai': 'CN',
      'asia/tokyo': 'JP', 'asia/seoul': 'KR', 'asia/kolkata': 'IN',
      'america/new_york': 'US', 'america/los_angeles': 'US', 'america/chicago': 'US',
      'america/toronto': 'CA', 'america/sao_paulo': 'BR', 'australia/sydney': 'AU'
    };
    const byTz = tzMap[tz];
    if (byTz && COUNTRY_MAP.has(byTz)) return COUNTRY_MAP.get(byTz)!;
    const langTag = String((navigator.languages && navigator.languages[0]) || navigator.language || '');
    const m = /[-_]([A-Za-z]{2})\b/.exec(langTag);
    if (m) {
      const f = COUNTRY_MAP.get(m[1].toUpperCase());
      if (f) return f;
    }
  } catch {}
  return GLOBAL_COUNTRIES[0];
}

export function countryFromPhone(phone: string, ccHint?: string, dialHint?: string): IntlCountry {
  if (ccHint) {
    const f = COUNTRY_MAP.get(String(ccHint).toUpperCase());
    if (f) return f;
  }
  const s = String(phone || '').trim();
  if (s.startsWith('+')) {
    const byLongDial = [...GLOBAL_COUNTRIES]
      .sort((a, b) => b.dial.length - a.dial.length)
      .find(c => s.startsWith(c.dial));
    if (byLongDial) return byLongDial;
  }
  if (dialHint) {
    const f = GLOBAL_COUNTRIES.find(c => c.dial === dialHint);
    if (f) return f;
  }
  if (/^01[0125]\d{8}$/.test(s)) return GLOBAL_COUNTRIES[0];
  return detectDefaultCountry();
}

export function toAsciiPhoneDigits(raw: string): string {
  return String(raw || '')
    .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
}

/* تطبيع ذكي للنص العربي والإنجليزي للبحث المتحمل للأخطاء الإملائية */
function normCountryQ(raw: string): string {
  return String(raw || '').toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0600-\u06FFa-z0-9+\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normPhoneticQ(s: string): string {
  return s
    .replace(/ص/g, 'س')
    .replace(/ض/g, 'د')
    .replace(/ط/g, 'ت')
    .replace(/[ظذ]/g, 'ز');
}

function damerauDist(a: string, b: string, cap = 2): number {
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > cap) return cap + 1;
  if (!la) return lb;
  if (!lb) return la;
  const dp: number[][] = Array.from({ length: la + 1 }, () => new Array(lb + 1).fill(0));
  for (let i = 0; i <= la; i++) dp[i][0] = i;
  for (let j = 0; j <= lb; j++) dp[0][j] = j;
  for (let i = 1; i <= la; i++) {
    let rowMin = cap + 1;
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > cap && i >= 2) return cap + 1;
  }
  return dp[la][lb];
}

export function searchWorldCountries(rawQuery: string, langCode: string): IntlCountry[] {
  const qNorm = normCountryQ(toAsciiPhoneDigits(rawQuery));
  if (!qNorm) return GLOBAL_COUNTRIES;
  const qNoPlus = qNorm.replace(/\+/g, '');
  const tokens = qNoPlus.split(' ').filter(Boolean);
  const scored: Array<{ c: IntlCountry; score: number; idx: number }> = [];

  for (let idx = 0; idx < GLOBAL_COUNTRIES.length; idx++) {
    const c = GLOBAL_COUNTRIES[idx];
    const locName = localizedCountryName(c, langCode);
    const dialClean = c.dial.replace(/\D/g, '');
    const primaryBlob = normCountryQ([locName, c.nameEn, c.nameAr, c.cc].join(' '));
    const secondaryBlob = normCountryQ([c.aliases, c.landTitle, c.dial].join(' '));
    const blob = (primaryBlob + ' ' + secondaryBlob).trim();
    const primaryWords = primaryBlob.split(' ').filter(Boolean);
    const secondaryWords = secondaryBlob.split(' ').filter(Boolean);

    if (qNorm === c.dial || (qNoPlus && qNoPlus === dialClean) || qNoPlus === c.cc.toLowerCase()) {
      scored.push({ c, score: 130, idx });
      continue;
    }
    if (primaryBlob.startsWith(qNoPlus) || primaryWords.some(w => w.startsWith(qNoPlus))) {
      scored.push({ c, score: 115, idx });
      continue;
    }
    const qPhon = normPhoneticQ(qNoPlus);
    if (qPhon && primaryWords.some(w => normPhoneticQ(w).startsWith(qPhon))) {
      scored.push({ c, score: 105, idx });
      continue;
    }
    if (tokens.every(t => primaryBlob.includes(t))) {
      scored.push({ c, score: 95, idx });
      continue;
    }
    if (secondaryWords.some(w => w.startsWith(qNoPlus)) || (dialClean && dialClean.startsWith(qNoPlus) && /^\d+$/.test(qNoPlus))) {
      scored.push({ c, score: 85, idx });
      continue;
    }
    if (tokens.every(t => blob.includes(t))) {
      scored.push({ c, score: 80, idx });
      continue;
    }

    // مطابقة تقريبية للأخطاء الإملائية الشائعة (1–2 حرف خطأ)
    let matchedWords = 0;
    let totalBest = 0;
    const scorePool = (words: string[], baseScore: number, tk: string) => {
      const maxEd = tk.length >= 6 ? 2 : 1;
      let best = -1;
      for (const w of words) {
        if (Math.abs(w.length - tk.length) <= maxEd) {
          const d = damerauDist(tk, w, maxEd);
          if (d <= maxEd) {
            const lenBonus = w.length === tk.length ? 8 : 0;
            const s = baseScore - d * 14 + lenBonus;
            if (s > best) best = s;
          }
        }
        if (w.length > tk.length && tk.length >= 4) {
          const pref = w.slice(0, tk.length);
          const dPref = damerauDist(tk, pref, 1);
          if (dPref <= 1) {
            const s = baseScore - 10 - dPref * 14;
            if (s > best) best = s;
          }
        }
      }
      return best;
    };

    for (const tk of tokens) {
      if (tk.length < 2) continue;
      if (primaryBlob.includes(tk)) { matchedWords++; totalBest += 76; continue; }
      if (blob.includes(tk)) { matchedWords++; totalBest += 66; continue; }
      const pScore = scorePool(primaryWords, 68, tk);
      const sScore = scorePool(secondaryWords, 54, tk);
      const bestTokenScore = Math.max(pScore, sScore);
      if (bestTokenScore > 0) {
        matchedWords++;
        totalBest += bestTokenScore;
      }
    }
    if (matchedWords === tokens.length && tokens.length > 0) {
      scored.push({ c, score: totalBest / tokens.length, idx });
    }
  }

  scored.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
  return scored.map(x => x.c);
}

export function normalizeIntlPhone(raw: string, selectedDial?: string, selectedCc?: string): { e164: string; dial: string; cc: string } | null {
  let s = toAsciiPhoneDigits(raw).replace(/[\s\-().]/g, '');
  if (!s) return null;
  if (s.startsWith('00')) s = '+' + s.slice(2);

  const selected = getCountryByCc(selectedCc || (selectedDial ? GLOBAL_COUNTRIES.find(x => x.dial === selectedDial)?.cc : 'EG'));
  const dial = selected.dial;
  const cc = selected.cc;
  const dialDigits = dial.replace(/\D/g, '');

  let nat = '';
  if (s.startsWith('+')) {
    const digits = s.slice(1).replace(/\D/g, '');
    if (!digits || !digits.startsWith(dialDigits)) return null; // يمنع كتابة كود دولة مختلف عن الدولة المختارة
    nat = digits.slice(dialDigits.length);
    if (selected.trunk && nat.startsWith(selected.trunk)) {
      const stripped = nat.slice(selected.trunk.length);
      if (stripped.length >= selected.minLen) nat = stripped;
    }
  } else {
    let digits = s.replace(/\D/g, '');
    if (!digits) return null;
    if (digits.startsWith(dialDigits) && digits.length >= dialDigits.length + selected.minLen) {
      digits = digits.slice(dialDigits.length);
    } else if (selected.trunk && digits.startsWith(selected.trunk)) {
      digits = digits.slice(selected.trunk.length);
    }
    nat = digits;
  }

  if (!nat || nat.length < selected.minLen || nat.length > selected.maxLen) return null;

  // منع الأرقام المصرية في أي دولة غير مصر
  if (cc !== 'EG' && /^1[0125]\d{8}$/.test(nat)) {
    const rawTrim = toAsciiPhoneDigits(raw).replace(/[\s\-().]/g, '');
    if (cc !== 'KR' || rawTrim.startsWith('011') || rawTrim.startsWith('012') || rawTrim.startsWith('015')) {
      return null;
    }
    // حتى لكوريا الجنوبية +82: لو بدأ بصيغة مصرية مرفوض لو 011/012/015 أو +20
    if (/^0?1[125]/.test(rawTrim)) return null;
  }

  try {
    const rx = new RegExp('^(?:' + selected.pat + ')$');
    if (!rx.test(nat)) return null;
  } catch {
    return null;
  }

  const full = dial + nat;
  const totalDigits = full.replace(/\D/g, '');
  if (totalDigits.length < 7 || totalDigits.length > 15) return null;
  return { e164: full, dial, cc };
}
