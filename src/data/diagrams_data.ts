import type { CourseId } from "@/types/mphil";

export interface SchoolSummaryRow {
  id: string;
  nameNp: string;
  nameEn: string;
  category: "आस्तिक" | "नास्तिक" | "तान्त्रिक/हिमाली";
  courseId: CourseId;
  founder: string;
  text: string;
  pramanaCount: number;
  pramanaLabel: string;
  ontologyCount: string;
  godView: string;
  causality: string;
  khyati: string;
  moksha: string;
  colorHex: string;
  mnemonic: string;
}

export const NINE_SCHOOLS_MATRIX: SchoolSummaryRow[] = [
  {
    id: "carvaka",
    nameNp: "चार्वाक (लोकायत)",
    nameEn: "Cārvāka",
    category: "नास्तिक",
    courseId: "ep708",
    founder: "बृहस्पति",
    text: "बार्हस्पत्य सूत्र / सर्वदर्शनसङ्ग्रह",
    pramanaCount: 1,
    pramanaLabel: "१ (प्रत्यक्ष मात्र)",
    ontologyCount: "४ महाभूत (आकाश अस्वीकार)",
    godView: "कट्टर अनीश्वरवादी",
    causality: "स्वभाववाद (Naturalism)",
    khyati: "अनुमान-शब्द खण्डन",
    moksha: "मरणमेवापवर्गः (मृत्यु नै मोक्ष)",
    colorHex: "#ef4444",
    mnemonic: "१ प्रमाण + ४ भूत + देहात्मवाद (किण्वादि मदशक्ति) + यावज्जीवेत् सुखं जीवेत्",
  },
  {
    id: "bauddha",
    nameNp: "बौद्ध दर्शन",
    nameEn: "Bauddha",
    category: "नास्तिक",
    courseId: "ep708",
    founder: "गौतम बुद्ध",
    text: "त्रिपिटक / मूलमध्यमककारिका",
    pramanaCount: 2,
    pramanaLabel: "२ (प्रत्यक्ष + अनुमान)",
    ontologyCount: "५ स्कन्ध / ७५ वा ४३ धर्म",
    godView: "अनीश्वरवादी र अनात्मवादी",
    causality: "प्रतीत्यसमुत्पाद (१२ निदान)",
    khyati: "आत्मख्याति / असत्ख्याति",
    moksha: "निर्वाण (तृष्णा-क्लेश शमन)",
    colorHex: "#14b8a6",
    mnemonic: "२ प्रमाण + ४ आर्यसत्य + अष्टाङ्गिक मार्ग + क्षणिकवाद (अर्थक्रियाकारित्व) + ४ सम्प्रदाय",
  },
  {
    id: "vaisheshika",
    nameNp: "वैशेषिक दर्शन",
    nameEn: "Vaiśeṣika",
    category: "आस्तिक",
    courseId: "ep706",
    founder: "महर्षि कणाद (उलूक)",
    text: "वैशेषिकसूत्र / प्रशस्तपादभाष्य",
    pramanaCount: 2,
    pramanaLabel: "२ (प्रत्यक्ष + अनुमान)",
    ontologyCount: "७ पदार्थ (६ भाव + ४ अभाव)",
    godView: "ईश्वर निमित्त कारण (महेश्वर)",
    causality: "असत्कार्यवाद / आरम्भवाद (परमाणु)",
    khyati: "अन्यथाख्याति / पीलुपाकवाद",
    moksha: "निःश्रेयस (आत्म-गुण शून्य अवस्था)",
    colorHex: "#10b981",
    mnemonic: "२ प्रमाण + ७ पदार्थ (द्र-गु-क-सा-वि-स-अ) + परमाणुवाद + पीलुपाक (अणु फुटेर पाक्ने)",
  },
  {
    id: "sankhya",
    nameNp: "साङ्ख्य दर्शन",
    nameEn: "Sāṅkhya",
    category: "आस्तिक",
    courseId: "ep705",
    founder: "कपिल मुनि",
    text: "साङ्ख्यकारिका (ईश्वरकृष्ण)",
    pramanaCount: 3,
    pramanaLabel: "३ (प्रत्यक्ष + अनुमान + शब्द)",
    ontologyCount: "२५ तत्त्व (पुरुष + प्रकृति + २३)",
    godView: "अनीश्वरवादी (निरीश्वर)",
    causality: "सत्कार्यवाद (प्रकृति-परिणामवाद)",
    khyati: "सदसत्ख्याति / विवेकख्याति",
    moksha: "कैवल्य (त्रिविध दुःखनिवृत्ति)",
    colorHex: "#f97316",
    mnemonic: "३ प्रमाण + २५ तत्त्व + पङ्गु-अन्धवत् संयोग + प्रदीपवत् त्रिगुण + नर्तकी-दर्शकवत् मोक्ष",
  },
  {
    id: "yoga",
    nameNp: "योग दर्शन",
    nameEn: "Yoga",
    category: "आस्तिक",
    courseId: "ep705",
    founder: "महर्षि पतञ्जलि",
    text: "योगसूत्र / व्यासभाव्य",
    pramanaCount: 3,
    pramanaLabel: "३ (प्रत्यक्ष + अनुमान + आगम)",
    ontologyCount: "२५ तत्त्व + २६औँ ईश्वर (पुरुषविशेष)",
    godView: "सेश्वरवादी (ईश्वरप्रणिधान)",
    causality: "सत्कार्यवाद (अभ्यास-वैराग्य)",
    khyati: "ऋतम्भरा प्रज्ञा (१.४८)",
    moksha: "कैवल्य (योगश्चित्तवृत्तिनिरोधः)",
    colorHex: "#84cc16",
    mnemonic: "३ प्रमाण + ८ अङ्ग (५ बहिरङ्ग + ३ संयम) + ७ चक्र + ५ वृत्ति + ५ क्लेश",
  },
  {
    id: "jaina",
    nameNp: "जैन दर्शन",
    nameEn: "Jaina",
    category: "नास्तिक",
    courseId: "ep708",
    founder: "ऋषभदेवदेखि महावीर",
    text: "तत्त्वार्थसूत्र (उमास्वाति)",
    pramanaCount: 3,
    pramanaLabel: "३ (प्रत्यक्ष + अनुमान + आगम)",
    ontologyCount: "७ तत्त्व / ६ द्रव्य",
    godView: "सृष्टिकर्ता अस्वीकार (तीर्थङ्कर)",
    causality: "सदसत् / स्याद्वाद (अनेकान्तवाद)",
    khyati: "सप्तभङ्गी नय (कथञ्चित्)",
    moksha: "कैवल्य (अनन्त-चतुष्टय प्राप्ति)",
    colorHex: "#eab308",
    mnemonic: "७ तत्त्व (जी-अ-आ-ब-सं-नि-मो) + त्रिरत्न + सप्तभङ्गी स्याद्वाद + अहिंसा परमोधर्मः",
  },
  {
    id: "nyaya",
    nameNp: "न्याय दर्शन",
    nameEn: "Nyāya",
    category: "आस्तिक",
    courseId: "ep706",
    founder: "महर्षि गौतम (अक्षपाद)",
    text: "न्यायसूत्र / तत्त्वचिन्तामणि",
    pramanaCount: 4,
    pramanaLabel: "४ (+ उपमान)",
    ontologyCount: "१६ पदार्थ, १२ प्रमेय",
    godView: "ईश्वर (उदयन: न्यायकुसुमाञ्जलि)",
    causality: "असत्कार्यवाद / पिण्डपाकवाद",
    khyati: "परतःप्रामाण्य, अन्यथाख्याति",
    moksha: "अपवर्ग (२१ दुःखको आत्यन्तिक नाश)",
    colorHex: "#3b82f6",
    mnemonic: "४ प्रमाण + १६ पदार्थ + ५ अवयव (प्र-हे-उ-उ-नि) + ५ हेत्वाभास + पिण्डपाक",
  },
  {
    id: "prabhakara",
    nameNp: "प्रभाकर मीमांसा (गुरु मत)",
    nameEn: "Prābhākara Mīmāṁsā",
    category: "आस्तिक",
    courseId: "ep707",
    founder: "प्रभाकर मिश्र",
    text: "बृहती / लघ्वी / प्रकरणपञ्चिका",
    pramanaCount: 5,
    pramanaLabel: "५ (+ अर्थापत्ति)",
    ontologyCount: "८ पदार्थ (+ शक्ति, सादृश्य, सङ्ख्या)",
    godView: "अनीश्वरवादी (वेद नित्य/अपौरुषेय)",
    causality: "नियोग-अपूर्व / शक्तिवाद (मणि-अग्नि)",
    khyati: "अख्यातिवाद, त्रिपुटीप्रत्यक्ष",
    moksha: "धर्माधर्म क्षय र निःश्रेयस",
    colorHex: "#a855f7",
    mnemonic: "५ प्रमाण + ८ पदार्थ (अभाव अस्वीकार: अधिकरणमात्रम्) + अन्विताभिधानवाद + शक्ति पदार्थ",
  },
  {
    id: "bhatta",
    nameNp: "भाट्ट मीमांसा",
    nameEn: "Bhāṭṭa Mīmāṁsā",
    category: "आस्तिक",
    courseId: "ep707",
    founder: "कुमारिल भट्ट (जैमिनि धारा)",
    text: "श्लोकवार्तिक / तन्त्रवार्तिक / मानमेयोदय",
    pramanaCount: 6,
    pramanaLabel: "६ (+ अनुपलब्धि)",
    ontologyCount: "५/६ पदार्थ, ११ द्रव्य (+ तम, शब्द)",
    godView: "अनीश्वरवादी (अपूर्व ४ तह)",
    causality: "स्वतःप्रामाण्य, आत्म-संस्कार अपूर्व",
    khyati: "विपरीतख्याति, ज्ञाताता गुण",
    moksha: "काम्य-निषिद्ध त्याग, स्वस्वरूप स्थिति",
    colorHex: "#ec4899",
    mnemonic: "६ प्रमाण (अनुपलब्धि थप) + ११ द्रव्य (+तम, +शब्द) + २४ गुण (ज्ञाताता) + अभिहितान्वयवाद",
  },
  {
    id: "vedanta",
    nameNp: "अद्वैत वेदान्त",
    nameEn: "Advaita Vedānta",
    category: "आस्तिक",
    courseId: "ep707",
    founder: "बादरायण / आदि शङ्कराचार्य",
    text: "प्रस्थानत्रयी (ब्रह्मसूत्रभाष्य)",
    pramanaCount: 6,
    pramanaLabel: "६ (व्यवहारे भाट्टनयः)",
    ontologyCount: "एकमात्र निर्गुण ब्रह्म (३ सत्ता)",
    godView: "व्यावहारिक ईश्वर (मायाधीश)",
    causality: "विवर्तवाद (अध्यास + माया)",
    khyati: "अनिर्वचनीयख्याति",
    moksha: "जीवन्मुक्ति र ब्रह्मैक्य (अहं ब्रह्मास्मि)",
    colorHex: "#0d9488",
    mnemonic: "त्रिसत्ता (पा-व्या-प्रा) + अध्यास (आवरण-विक्षेप) + पञ्चीकरण (१/२ + ४×१/८) + विवर्त",
  },
  {
    id: "shaiva_bon",
    nameNp: "शैव-शाक्त-बोन",
    nameEn: "Śaiva-Śākta-Bon",
    category: "तान्त्रिक/हिमाली",
    courseId: "ep708",
    founder: "वसुगुप्त-अभिनवगुप्त | तोन्पा शेनराब",
    text: "शिवसूत्र-तन्त्रालोक | जोङ्चेन",
    pramanaCount: 3,
    pramanaLabel: "प्रत्यक्ष + अनुमान + आगम",
    ontologyCount: "३६ तत्त्व (शैव) / जोङ्चेन (बोन)",
    godView: "परमशिव / आद्यशक्ति / कुन्तु जाङ्पो",
    causality: "आभासवाद / शक्तिपरिणामवाद",
    khyati: "प्रकाश-विमर्श र प्रत्यभिज्ञा",
    moksha: "शिवत्व-प्रत्यभिज्ञा / इन्द्रेणी देह ('जा-लुस्)",
    colorHex: "#6366f1",
    mnemonic: "३६ तत्त्व (५ शुद्ध + ७ शु.अ. + २४ अशुद्ध) | ५ कञ्चुक | बोन = क दग्, ल्हुन् ग्रुब्, ऋग्पा",
  },
];

export interface DiagramDetailNode {
  id: string;
  label: string;
  sublabel?: string;
  sanskrit?: string;
  nepaliExplanation: string;
  englishGloss: string;
  courseId: CourseId;
  topicHash?: string;
}

export const CAUSALITY_NODES: DiagramDetailNode[] = [
  {
    id: "satkaryavada",
    label: "१. सत्कार्यवाद (परिणामवाद)",
    sublabel: "साङ्ख्य र योग दर्शन",
    sanskrit: "असदकरणादुपादानग्रहणात्... सत्कार्यम् ॥ (साङ्ख्यकारिका ९)",
    nepaliExplanation:
      "उत्पत्तिपूर्व नै कार्य कारणभित्र सूक्ष्म रूपमा अवस्थित रहन्छ। दही दूधभित्रै लुकेको हुन्छ र कुमालेले विशेष कारणबाटै घडा बनाउँछ — शून्यबाट नयाँ वस्तु जन्मिँदैन।",
    englishGloss: "Theory of Pre-existent Effect (Real Transformation / Parinamavada).",
    courseId: "ep705",
    topicHash: "ep705-t-1",
  },
  {
    id: "asatkaryavada",
    label: "२. असत्कार्यवाद (आरम्भवाद)",
    sublabel: "न्याय र वैशेषिक दर्शन",
    sanskrit: "प्रागसतः कार्यस्य उत्पत्तिः (आरम्भवाद)",
    nepaliExplanation:
      "उत्पन्न हुनुअघि घडा माटोमा वा कपडा धागोमा हुँदैन (प्रागभाव)। नित्य परमाणु र अवयवको संयोगबाट नितान्त नयाँ 'आरम्भ' हुन्छ (३ कारण : समवायि, असमवायि, निमित्त)।",
    englishGloss: "Theory of Non-existent Effect / New Beginning (Arambhavada).",
    courseId: "ep706",
    topicHash: "ep706-t-11",
  },
  {
    id: "vivartavada",
    label: "३. विवर्तवाद (मायावाद)",
    sublabel: "अद्वैत वेदान्त",
    sanskrit: "अतत्त्वतोऽन्यथाप्रथा विवर्तः (ब्रह्म सत्यं जगन्मिथ्या)",
    nepaliExplanation:
      "कारण (ब्रह्म) वास्तवमा नबदलिई अज्ञान/मायाका कारण अर्को रूप (जगत्) जस्तो मात्र भासिनु विवर्त हो — जस्तै अँध्यारोमा डोरी नबदलिई सर्प मात्र देखिन्छ।",
    englishGloss: "Apparent Transformation without altering the substrate Brahman (Vivartavada).",
    courseId: "ep707",
    topicHash: "ep707-t-22",
  },
  {
    id: "pratitya",
    label: "४. प्रतीत्यसमुत्पाद",
    sublabel: "बौद्ध दर्शन (मध्यम मार्ग)",
    sanskrit: "अस्मिन् सति इदं भवति (यो हुँदा त्यो उत्पन्न हुन्छ)",
    nepaliExplanation:
      "जगत् न स्थायी ईश्वर-सृष्टि हो न आकस्मिक संयोग; हरेक वस्तु क्षणिक हेतु-प्रत्ययको निर्भरतामा उत्पन्न हुन्छ (१२ निदानचक्र : अविद्या -> संस्कार -> ... -> जरामरण)।",
    englishGloss: "Dependent Origination (Twelve-Link Causal Chain rejecting eternalism and nihilism).",
    courseId: "ep708",
    topicHash: "ep708-t-20",
  },
  {
    id: "shaktiparinama",
    label: "५. शक्तिपरिणामवाद र आभासवाद",
    sublabel: "शाक्त र काश्मीर शैव",
    sanskrit: "शिवः शक्त्या युक्तो यदि भवति शक्तः प्रभवितुम्",
    nepaliExplanation:
      "परमशिव वा आद्यशक्ति बिनाकुनै बाह्य माया आफ्नो स्वातन्त्र्य शक्तिको ऐनामा ३६ तत्त्वका रूपमा जगत् प्रकट गर्छिन् (जस्तै सुन नबिग्रिई कङ्कण बन्दछ — वल्लभ मत: अविकृत परिणामवाद)।",
    englishGloss: "Creative Self-Manifestation of Consciousness & Shakti (Abhasavada / Shakti-Parinamavada).",
    courseId: "ep708",
    topicHash: "ep708-t-34",
  },
];
