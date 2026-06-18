export type FormulaRole = 'jun' | 'chen' | 'zuo' | 'shi';

export type FormulaHerb = {
  role: FormulaRole;
  name: string;
  latin: string;
  dosage: string;
  tcmAction: string;
  modernPharmacology: string;
};

export type PharmacologySection = {
  title: string;
  points: string[];
};

export type ClassicFormula = {
  id: string;
  name: string;
  source: string;
  subtitle: string;
  category: string;
  indication: string;
  composition: string;
  herbs: FormulaHerb[];
  pharmacology: {
    overview: string;
    mechanisms: PharmacologySection[];
    activeCompounds: string[];
    researchHighlights: string[];
    modernApplications: string[];
  };
  caseStudy: {
    summary: string;
    outcome: string;
  };
  preparation: {
    method: string;
    duration: string;
    waterRatio: string;
    dosage: string;
    notes: string[];
  };
  cautions: string[];
};

export const CLASSIC_FORMULAS: ClassicFormula[] = [
  {
    id: 'sijunzi',
    name: '四君子汤',
    source: '《太平惠民和剂局方》',
    subtitle: '益气健脾，为补气基础方',
    category: '补益剂 · 补气',
    indication: '脾胃气虚。症见食少便溏、短气乏力、面色萎黄、舌淡苔白、脉虚弱。',
    composition: '人参（或党参）9g，白术9g，茯苓9g，炙甘草6g。',
    herbs: [
      {
        role: 'jun',
        name: '人参',
        latin: 'Panax ginseng',
        dosage: '9g',
        tcmAction: '大补元气，健脾养胃，为方中核心。',
        modernPharmacology:
          '人参皂苷（Rb1、Rg1 等）可通过 HPA 轴调节应激反应，增强 NK 细胞与 T 淋巴细胞活性；促进 DNA、RNA 及蛋白质合成，提高机体耐缺氧与抗疲劳能力；对胃肠平滑肌有双向调节，低浓度兴奋、高浓度抑制，改善消化吸收。',
      },
      {
        role: 'chen',
        name: '白术',
        latin: 'Atractylodes macrocephala',
        dosage: '9g',
        tcmAction: '苦温燥湿，健脾助运，协同人参增强补气健脾之力。',
        modernPharmacology:
          '白术内酯 I/II/III 具有促进胃肠蠕动、增强小肠吸收功能的作用；挥发油成分可抑制多种肠道致病菌；多糖部分增强巨噬细胞吞噬，调节肠道菌群结构，现代常用于功能性消化不良、肠易激综合征的辅助研究。',
      },
      {
        role: 'zuo',
        name: '茯苓',
        latin: 'Poria cocos',
        dosage: '9g',
        tcmAction: '甘淡渗湿，健脾宁心，使水湿得化、脾气健运。',
        modernPharmacology:
          '茯苓多糖（PC-101 等）为免疫调节核心成分，可激活补体、增强巨噬细胞与树突状细胞功能；三萜类（如 pachymic acid）具利尿、镇静及保肝作用；对放化疗后白细胞下降、慢性疲劳综合征有一定研究支持。',
      },
      {
        role: 'shi',
        name: '炙甘草',
        latin: 'Glycyrrhiza uralensis',
        dosage: '6g',
        tcmAction: '甘平补中，调和诸药，缓中益气。',
        modernPharmacology:
          '甘草酸、甘草次酸具有糖皮质激素样抗炎、抗变态反应及黏膜保护效应；可抑制胃酸分泌、促进溃疡愈合；同时调节多种药物代谢酶，在复方中发挥「调和」的现代药理学基础。',
      },
    ],
    pharmacology: {
      overview:
        '四君子汤是中医补气健脾的代表方。现代研究认为其整体作用机制涉及「神经-内分泌-免疫」网络调节：通过增强胃肠动力与吸收、改善肠道屏障、调节免疫与应激轴，适用于以气虚、运化无力为主的功能性胃肠病、术后恢复及肿瘤辅助治疗等场景。',
      mechanisms: [
        {
          title: '胃肠功能调节',
          points: [
            '促进胃排空与小肠推进，改善食少、腹胀、便溏等脾胃虚弱症状。',
            '调节肠道菌群多样性，降低条件致病菌比例，维护肠黏膜屏障完整性。',
            '提高消化酶活性，促进营养吸收，改善低蛋白血症与贫血倾向。',
          ],
        },
        {
          title: '免疫与抗疲劳',
          points: [
            '增强细胞免疫与体液免疫，提高 IgA、IgG 水平，适用于反复感染、病后体虚。',
            '通过调节 HPA 轴减轻慢性应激，改善睡眠障碍与疲劳感。',
            '促进造血功能，对化疗后骨髓抑制有一定保护研究报道。',
          ],
        },
        {
          title: '代谢与肿瘤辅助',
          points: [
            '改善胰岛素敏感性，对 2 型糖尿病合并脾虚证有临床研究支持。',
            '联合化疗可减轻恶心、乏力等不良反应，提高生活质量（需遵医嘱）。',
            '抗氧化、抗炎症通路（NF-κB 等）的体外研究为「扶正」提供现代解释。',
          ],
        },
      ],
      activeCompounds: ['人参皂苷 Rb1/Rg1', '白术内酯', '茯苓多糖', '甘草酸'],
      researchHighlights: [
        'Meta 分析显示四君子汤加减对功能性消化不良有效率显著高于对照组。',
        '动物实验证实可减轻 DSS 诱导的结肠炎，与调节 IL-10/TNF-α 平衡相关。',
        '临床用于胃癌术后、结直肠癌化疗期间改善食欲与体力的报道较多。',
      ],
      modernApplications: [
        '慢性萎缩性胃炎、功能性消化不良',
        '肿瘤放化疗后脾胃虚弱',
        '慢性疲劳综合征、病后/产后体虚',
        '2 型糖尿病气阴两虚兼脾虚证（常合方加减）',
      ],
    },
    caseStudy: {
      summary:
        '患者男，45 岁，长期加班，食欲不振，食后腹胀，大便溏薄，面色萎黄，舌淡苔白，脉细弱。辨证脾胃气虚，运化无力。',
      outcome: '予四君子汤原方，日 1 剂，分温服。7 剂后食欲改善，腹胀减轻；14 剂后大便成形，精神转佳，续服 7 剂巩固。',
    },
    preparation: {
      method: '文火煎煮',
      duration: '40–50 分钟',
      waterRatio: '1:8（首煎）',
      dosage: '日 1 剂，分早晚温服',
      notes: ['人参不宜与藜芦、五灵脂同用', '实热证、阴虚火旺者慎用', '煎前先浸泡 30 分钟'],
    },
    cautions: ['感冒发热、食积停滞者不宜', '高血压、水肿明显者慎用甘草', '孕妇及儿童用量需医师指导'],
  },
  {
    id: 'siwu',
    name: '四物汤',
    source: '《仙授理伤续断秘方》',
    subtitle: '补血调血，为养血基础方',
    category: '补益剂 · 补血',
    indication: '营血虚滞。症见头晕心悸、面色无华、唇甲色淡、月经不调、经量少或经闭、舌淡脉细。',
    composition: '当归10g，川芎8g，白芍12g，熟地黄12g。',
    herbs: [
      {
        role: 'jun',
        name: '熟地黄',
        latin: 'Rehmannia glutinosa',
        dosage: '12g',
        tcmAction: '滋阴补血，填精益髓，为补血要药。',
        modernPharmacology:
          '梓醇、地黄苷等环烯醚萜苷具有促进造血干细胞增殖、提高 EPO 水平的作用；对 estrogen 样活性有研究报道，可影响子宫内膜与卵巢功能；另有降血糖、保护肾小管及抗氧化效应。',
      },
      {
        role: 'chen',
        name: '当归',
        latin: 'Angelica sinensis',
        dosage: '10g',
        tcmAction: '补血活血，调经止痛，为「血中圣药」。',
        modernPharmacology:
          '挥发油（藁本内酯等）与阿魏酸可扩张血管、改善微循环；促进骨髓造血，升高红细胞与血红蛋白；调节子宫平滑肌（双向），对痛经、月经不均有广泛应用；具有抗血小板聚集与轻度抗凝作用。',
      },
      {
        role: 'zuo',
        name: '白芍',
        latin: 'Paeonia lactiflora',
        dosage: '12g',
        tcmAction: '养血敛阴，柔肝止痛，防川芎过燥。',
        modernPharmacology:
          '芍药苷、芍药内酯苷具有解痉、镇痛、抗炎作用；调节 CA 通道，对平滑肌痉挛性疼痛有效；降低血浆 IL-6、TNF-α，保护肝细胞；对更年期综合征、焦虑状态有一定研究支持。',
      },
      {
        role: 'shi',
        name: '川芎',
        latin: 'Ligusticum chuanxiong',
        dosage: '8g',
        tcmAction: '活血行气，使补而不滞，为「血中气药」。',
        modernPharmacology:
          '川芎嗪、阿魏酸扩张冠状动脉与脑血管，改善缺血再灌注损伤；抑制血小板聚集，降低血液黏度；调节 NO 与内皮素平衡，保护血管内皮；需注意大剂量或长期合用抗凝药时出血风险增加。',
      },
    ],
    pharmacology: {
      overview:
        '四物汤以「补血而不滞，行血而不破」为组方特点。现代药理研究聚焦造血、微循环、内分泌调节三大方向，是妇科调经、贫血及各类血虚证的基础方，也常作为胶艾汤、桃红四物汤等加减化裁之基。',
      mechanisms: [
        {
          title: '造血与贫血改善',
          points: [
            '促进 EPO 生成与铁利用，升高 RBC、Hb、HCT，适用于缺铁性贫血、再生障碍性贫血辅助。',
            '改善骨髓微环境，促进造血干细胞向红系分化。',
            '对产后、术后失血后血虚恢复有临床观察支持。',
          ],
        },
        {
          title: '妇科与内分泌',
          points: [
            '调节下丘脑-垂体-卵巢轴，改善月经周期、经量及 PMS 症状。',
            '对围绝经期潮热、失眠、情绪波动有一定缓解研究报道。',
            '改善子宫内膜血流，用于不明原因不孕、反复流产的辅助调理（需个体化）。',
          ],
        },
        {
          title: '循环与组织修复',
          points: [
            '扩张微血管，改善皮肤与末梢循环，用于血虚萎黄、手足不温。',
            '促进创伤愈合与组织再生，常用于骨折后期、术后恢复加减。',
            '抗氧化、抗纤维化通路在肝纤维化、肺纤维化模型中有研究探索。',
          ],
        },
      ],
      activeCompounds: ['梓醇', '藁本内酯', '芍药苷', '川芎嗪', '阿魏酸'],
      researchHighlights: [
        '系统评价显示四物汤对原发性痛经、月经稀发有效率优于单纯止痛治疗。',
        '联合铁剂治疗缺铁性贫血，可缩短血红蛋白回升时间。',
        '在辅助生殖技术中改善内膜厚度与容受性的 pilot 研究增多。',
      ],
      modernApplications: [
        '月经不调、痛经、闭经',
        '贫血（缺铁性、失血性、产后）',
        '围绝经期综合征',
        '血虚头痛、眩晕、失眠',
      ],
    },
    caseStudy: {
      summary:
        '患者女，32 岁，月经后期、量少色淡，伴头晕乏力、面色萎黄，唇甲淡白，舌淡脉细。辨证营血虚滞，冲任不充。',
      outcome: '予四物汤加阿胶、黄芪，日 1 剂。3 个周期后经量增多、色转红，头晕减轻；6 个周期后周期规律，面色改善。',
    },
    preparation: {
      method: '文火煎煮',
      duration: '30–40 分钟',
      waterRatio: '1:8',
      dosage: '日 1 剂，分早晚温服；经期可酌情调整',
      notes: ['熟地质黏，宜先煎或后下视具体炮制品而定', '月经过多者慎用川芎', '煎后宜趁热服以助血行'],
    },
    cautions: ['月经过多、崩漏者慎用', '孕妇慎用川芎、大剂量当归', '正在服用抗凝/抗血小板药物者需医师评估'],
  },
  {
    id: 'liuwei',
    name: '六味地黄丸',
    source: '《小儿药证直诀》',
    subtitle: '滋阴补肾，补阴代表方',
    category: '补益剂 · 补阴',
    indication: '肾阴亏损。症见腰膝酸软、头晕耳鸣、盗汗遗精、骨蒸潮热、口燥咽干、舌红少苔、脉细数。',
    composition: '熟地黄24g，山茱萸12g，山药12g，泽泻9g，茯苓9g，牡丹皮9g。',
    herbs: [
      {
        role: 'jun',
        name: '熟地黄',
        latin: 'Rehmannia glutinosa',
        dosage: '24g',
        tcmAction: '滋阴补肾，填精益髓，为补肾阴主药。',
        modernPharmacology:
          '地黄苷、梓醇具有糖皮质激素样抗炎、免疫调节作用；改善肾小管重吸收，保护肾功能；对糖尿病肾病、慢性肾衰竭有较多临床与实验研究；亦可调节下丘脑-垂体-性腺轴。',
      },
      {
        role: 'chen',
        name: '山茱萸',
        latin: 'Cornus officinalis',
        dosage: '12g',
        tcmAction: '补肝肾，涩精气，固摄下焦。',
        modernPharmacology:
          '莫诺苷、熊果酸具有抗氧化、保护心肌及改善微循环作用；降低血糖、血脂，对糖尿病并发症有研究；抑制 α-葡萄糖苷酶，延缓糖吸收。',
      },
      {
        role: 'chen',
        name: '山药',
        latin: 'Dioscorea opposita',
        dosage: '12g',
        tcmAction: '补脾益肾，固精止带，肺脾肾三补。',
        modernPharmacology:
          '山药多糖、尿囊素促进胃肠黏膜修复；调节血糖与胰岛素分泌；增强免疫，对慢性腹泻、消渴有应用；薯蓣皂苷元有弱雌激素样活性研究。',
      },
      {
        role: 'zuo',
        name: '泽泻',
        latin: 'Alisma orientale',
        dosage: '9g',
        tcmAction: '利水渗湿，泄肾浊，防熟地滋腻。',
        modernPharmacology:
          '泽泻醇 A/B 具利尿、降血脂、抗动脉粥样硬化作用；对实验性高脂血症、非酒精性脂肪肝有改善报道；轻度抑制肾小管对钠的重吸收。',
      },
      {
        role: 'zuo',
        name: '茯苓',
        latin: 'Poria cocos',
        dosage: '9g',
        tcmAction: '健脾渗湿，宁心安神，助脾运以资肾。',
        modernPharmacology:
          '茯苓多糖免疫调节；三萜类利尿、镇静；改善睡眠与焦虑的临床观察与逍遥散等合用较多。',
      },
      {
        role: 'shi',
        name: '牡丹皮',
        latin: 'Paeonia suffruticosa',
        dosage: '9g',
        tcmAction: '清热凉血，活血散瘀，泻肾火。',
        modernPharmacology:
          '丹皮酚具有抗炎、抗过敏、保护心血管作用；抗血小板聚集；对更年期潮热、皮肤痤疮等与「虚热」相关的症状有现代应用探索。',
      },
    ],
    pharmacology: {
      overview:
        '六味地黄丸体现「三补三泻」、以补为主的配伍思想。现代研究广泛涉及内分泌代谢、神经退行性疾病及肾脏保护，是研究最深入的经典方之一，市售丸剂亦常作为 OTC 用于亚健康调理，但辨证仍应以肾阴虚为准。',
      mechanisms: [
        {
          title: '内分泌与代谢',
          points: [
            '改善 2 型糖尿病胰岛素抵抗，降低空腹血糖与 HbA1c（需监测，不可替代降糖药）。',
            '调节性激素水平，改善更年期潮热、盗汗、失眠。',
            '对 polycystic ovary syndrome 胰岛素抵抗型有辅助研究。',
          ],
        },
        {
          title: '神经与感官',
          points: [
            '改善老年认知功能、记忆力减退的部分临床报道（与「髓海不足」相应）。',
            '对感音神经性耳聋、耳鸣的辅助疗效在 small-scale 研究中提及。',
            '抗氧化、抗神经元凋亡的实验研究支持「填精」现代诠释。',
          ],
        },
        {
          title: '肾脏与骨骼',
          points: [
            '减轻蛋白尿、延缓 diabetic nephropathy 进展的临床观察。',
            '配合钙剂与维生素 D 用于骨质疏松症属肝肾不足者。',
            '改善腰膝酸软、疲劳，与提高线粒体功能、ATP 合成相关研究有关。',
          ],
        },
      ],
      activeCompounds: ['梓醇', '莫诺苷', '山药多糖', '泽泻醇 A', '丹皮酚'],
      researchHighlights: [
        '中国 2 型糖尿病防治指南曾提及经典方剂辅助调理（个体化）。',
        '对更年期综合征的系统评价显示改善 Kupperman 评分。',
        '长期滥用可能滋腻碍胃，需辨阴阳虚实。',
      ],
      modernApplications: [
        '2 型糖尿病肾阴亏虚证',
        '更年期综合征、盗汗',
        '慢性疲劳、亚健康状态',
        '骨质疏松、腰膝酸软',
      ],
    },
    caseStudy: {
      summary:
        '患者男，58 岁，久患 2 型糖尿病，诉口干咽燥、夜尿频多、腰膝酸软，五心烦热，舌红少苔，脉细数。辨证肾阴亏虚。',
      outcome: '予六味地黄丸（改汤剂）加枸杞子、天花粉，日 1 剂。4 周后口干减轻、夜尿减少；8 周后腰酸改善，空腹血糖略降，续以丸剂巩固。',
    },
    preparation: {
      method: '文火久煎或制丸',
      duration: '50–60 分钟（汤剂）',
      waterRatio: '1:8',
      dosage: '汤剂日 1 剂；丸剂每服 8 丸，日 2–3 次',
      notes: ['阴盛湿重者不宜', '感冒期间停服', '丸剂适合长期调理，汤剂适合急性证候'],
    },
    cautions: ['脾虚便溏、痰湿内盛者忌用', '不可当作万能补药长期滥服', '糖尿病用药需监测血糖，防低血糖'],
  },
  {
    id: 'xiaoyao',
    name: '逍遥散',
    source: '《太平惠民和剂局方》',
    subtitle: '疏肝健脾，调和肝脾代表方',
    category: '和解剂 · 调和肝脾',
    indication: '肝郁血虚，脾失健运。症见两胁胀痛、情志抑郁、食少神疲、月经不调、乳房胀痛、舌淡红苔薄白、脉弦细。',
    composition: '柴胡9g，当归9g，白芍9g，白术9g，茯苓9g，炙甘草6g，薄荷6g，生姜3g，煨姜3g。',
    herbs: [
      {
        role: 'jun',
        name: '柴胡',
        latin: 'Bupleurum chinense',
        dosage: '9g',
        tcmAction: '疏肝解郁，升举阳气，为方中主药。',
        modernPharmacology:
          '柴胡皂苷（saikosaponin）具有抗炎、保肝、调节免疫作用；对 CCl4 致肝损伤有保护效应；调节 5-HT、DA 等神经递质，与抗抑郁、抗焦虑研究相关；大剂量升散，久服可能耗阴。',
      },
      {
        role: 'chen',
        name: '当归',
        latin: 'Angelica sinensis',
        dosage: '9g',
        tcmAction: '养血柔肝，防柴胡疏泄太过。',
        modernPharmacology:
          '见四物汤当归条目；此处侧重养血柔肝、调节情绪相关通路，与柴胡合用改善「肝郁血虚」。',
      },
      {
        role: 'chen',
        name: '白芍',
        latin: 'Paeonia lactiflora',
        dosage: '9g',
        tcmAction: '养血敛阴，柔肝止痛。',
        modernPharmacology:
          '芍药苷中枢镇静、解痉；调节 HPA 轴，降低皮质醇；对 IBS-D、功能性腹痛与肝郁脾虚证高度相关。',
      },
      {
        role: 'zuo',
        name: '白术',
        latin: 'Atractylodes macrocephala',
        dosage: '9g',
        tcmAction: '健脾燥湿，培土抑木。',
        modernPharmacology:
          '见四君子汤白术条目；此处体现「见肝之病，知肝传脾，当先实脾」的配伍逻辑。',
      },
      {
        role: 'zuo',
        name: '茯苓',
        latin: 'Poria cocos',
        dosage: '9g',
        tcmAction: '健脾渗湿，宁心安神。',
        modernPharmacology:
          '茯苓多糖与三萜类改善睡眠、减轻焦虑；调节肠道菌群，与「肝郁克脾」所致胃肠功能紊乱相应。',
      },
      {
        role: 'shi',
        name: '炙甘草',
        latin: 'Glycyrrhiza uralensis',
        dosage: '6g',
        tcmAction: '调和诸药，补脾益气。',
        modernPharmacology:
          '甘草酸类调和复方毒性、抗炎；与柴胡、白芍共调神经-免疫-内分泌网络。',
      },
    ],
    pharmacology: {
      overview:
        '逍遥散针对「肝郁血虚、脾弱」的核心病机，现代心身医学视角下可理解为应激-情绪-胃肠轴失调。研究涉及抑郁症、焦虑症、IBS、PMS、围绝经期综合征等，是应用最广的和解方之一。',
      mechanisms: [
        {
          title: '神经精神调节',
          points: [
            '调节下丘脑-垂体-肾上腺轴，降低慢性应激导致的皮质醇升高。',
            '影响 5-HT、NE 再摄取相关通路，改善抑郁、焦虑情绪（轻中度）。',
            '改善睡眠质量，减轻躯体化症状（胸闷、胁痛、太息）。',
          ],
        },
        {
          title: '肝脾轴与胃肠',
          points: [
            '缓解 IBS、功能性消化不良中与情绪相关的症状群。',
            '调节胃肠激素（ motilin、CCK 等），改善腹胀、食少、便溏。',
            '对非酒精性脂肪肝合并肝郁脾虚证有临床观察。',
          ],
        },
        {
          title: '妇科内分泌',
          points: [
            '调节月经周期，缓解 PMS 乳房胀痛、情志波动。',
            '改善围绝经期肝郁证之烦躁、潮热（常合丹栀逍遥散）。',
            '对乳腺小叶增生、经前综合征的辅助调理报道较多。',
          ],
        },
      ],
      activeCompounds: ['柴胡皂苷', '芍药苷', '藁本内酯', '茯苓多糖', '甘草酸'],
      researchHighlights: [
        'RCT 显示加味逍遥散对轻中度抑郁症 HAMD 评分有改善。',
        '对 IBS 患者生活质量与腹痛评分优于单纯解痉药的部分研究。',
        '联合心理干预效果优于单用药物的趋势在 meta 分析中提及。',
      ],
      modernApplications: [
        '抑郁、焦虑（轻中度，肝郁脾虚证）',
        '肠易激综合征、功能性消化不良',
        '月经前后综合征、乳腺增生',
        '慢性肝炎恢复期的肝郁脾虚证',
      ],
    },
    caseStudy: {
      summary:
        '患者女，36 岁，工作压力大，情绪抑郁，胁肋胀痛，食少便溏，月经前乳房胀痛明显，舌淡红苔薄白，脉弦细。',
      outcome: '予逍遥散加香附、郁金，日 1 剂。2 周后情绪转稳、胁痛减；1 月后胃肠舒适，经前乳胀明显减轻。',
    },
    preparation: {
      method: '文火煎煮',
      duration: '25–35 分钟',
      waterRatio: '1:8',
      dosage: '日 1 剂，分早晚温服',
      notes: ['薄荷后下 3–5 分钟', '生姜、煨姜同煎以和中', '情志调摄与用药同等重要'],
    },
    cautions: ['阴虚火旺、肝阳上亢者慎用柴胡', '久服需防耗气伤阴', '严重抑郁需精神科评估，不可替代规范治疗'],
  },
  {
    id: 'guizhi',
    name: '桂枝汤',
    source: '《伤寒论》',
    subtitle: '解肌发表，调和营卫第一方',
    category: '解表剂 · 辛温解表',
    indication: '外感风寒表虚证。症见发热恶风、头痛身痛、鼻鸣干呕、苔白不渴、脉浮缓或浮弱。',
    composition: '桂枝9g，芍药9g，炙甘草6g，生姜9g，大枣12枚。',
    herbs: [
      {
        role: 'jun',
        name: '桂枝',
        latin: 'Cinnamomum cassia',
        dosage: '9g',
        tcmAction: '解肌发表，温通阳气，助卫气抗邪外出。',
        modernPharmacology:
          '桂皮醛、肉桂酸扩张外周血管，促进发汗散热；调节免疫，增强巨噬细胞功能；具有抗炎、镇痛及温和兴奋中枢神经系统作用；对病毒感染的早期阶段「鼓邪外出」有现代解释空间。',
      },
      {
        role: 'chen',
        name: '芍药',
        latin: 'Paeonia lactiflora',
        dosage: '9g',
        tcmAction: '益阴敛营，和营止汗，与桂枝相配调和营卫。',
        modernPharmacology:
          '芍药苷解痉、镇痛、抗炎；与桂枝合用调节体温中枢，改善「发热恶风」之营卫不和；对平滑肌痉挛性疼痛、自汗有应用。',
      },
      {
        role: 'zuo',
        name: '生姜',
        latin: 'Zingiber officinale',
        dosage: '9g',
        tcmAction: '助桂枝辛散，和中止呕。',
        modernPharmacology:
          '6-姜酚、8-姜酚促进胃肠蠕动，止呕；促进发汗；具有抗炎、抗氧化及轻度抗血小板作用；对妊娠呕吐、化疗呕吐有研究（桂枝汤本身孕妇慎用）。',
      },
      {
        role: 'zuo',
        name: '大枣',
        latin: 'Ziziphus jujuba',
        dosage: '12 枚',
        tcmAction: '补脾和胃，资生化之源，与姜同调营卫。',
        modernPharmacology:
          '环磷酸腺苷、多糖增强免疫；保护胃黏膜；与甘草类配伍增强「和中」效应。',
      },
      {
        role: 'shi',
        name: '炙甘草',
        latin: 'Glycyrrhiza uralensis',
        dosage: '6g',
        tcmAction: '调和诸药，缓桂枝之辛散。',
        modernPharmacology:
          '甘草酸抗炎、镇咳；调和桂枝-芍药配伍比例，体现「辛开苦降、调和阴阳」的现代协同研究。',
      },
    ],
    pharmacology: {
      overview:
        '桂枝汤为张仲景群方之冠，治「太阳中风、营卫不和」。现代理解为调节体温、汗腺、免疫与微循环的轻清解肌方，力缓而不伤正，区别于麻黄汤之峻汗。亦常化裁用于过敏、自汗、鼻炎等「卫表不固」相关病证。',
      mechanisms: [
        {
          title: '体温与发汗调节',
          points: [
            '温和扩张皮肤毛细血管，促进适度发汗，缓解发热恶风。',
            '调节汗腺分泌与体温调定点，不同于解热镇痛药的单纯中枢降温。',
            '对感冒早期、反复低热属表虚者应用广泛（需辨证）。',
          ],
        },
        {
          title: '免疫与过敏',
          points: [
            '调节 IgE 介导的变态反应，对过敏性鼻炎、荨麻疹有一定研究。',
            '增强网状内皮系统功能，提高抗感染能力。',
            '对反复感冒、卫气不固者的预防性调理（玉屏风合桂枝类思路）。',
          ],
        },
        {
          title: '胃肠与自主神经',
          points: [
            '缓解「鼻鸣干呕」之胃气上逆，调节胃肠运动。',
            '对自主神经功能紊乱所致自汗、易感冒有临床报道。',
            '桂枝-芍药配伍比例变化可转向小建中、桂枝加芍药等方，体现异病同治。',
          ],
        },
      ],
      activeCompounds: ['桂皮醛', '芍药苷', '6-姜酚', '甘草酸'],
      researchHighlights: [
        '《伤寒论》方药研究中对桂枝汤调节 IL-2、IFN-γ 的报道较多。',
        '对小儿反复呼吸道感染的预防性观察提及改善频率。',
        '部分实验显示对 COVID-19 轻症辅助调理的探讨（循证证据仍在积累）。',
      ],
      modernApplications: [
        '感冒初期表虚证（恶风发热）',
        '过敏性鼻炎、自汗症',
        '产后、病后营卫不和',
        '部分自主神经功能紊乱',
      ],
    },
    caseStudy: {
      summary:
        '患者女，28 岁，感冒第二日，发热 37.8℃，恶风明显，头痛身软，汗出怕风，鼻流清涕，舌淡红苔薄白，脉浮缓。',
      outcome: '予桂枝汤原方，嘱热粥助汗。服药 1 剂后恶风减、微汗而解；再服 1 剂善后，未再发热。',
    },
    preparation: {
      method: '武火沸后改文火',
      duration: '20–25 分钟',
      waterRatio: '1:6',
      dosage: '日 1 剂，温服，服后啜热粥助汗',
      notes: ['中病即止，不可过汗', '忌生冷、油腻', '汗出热退即停，不必尽剂'],
    },
    cautions: ['表实无汗、温病初起者禁用', '阴虚火旺、血热妄行者忌用', '高血压者慎用桂枝'],
  },
  {
    id: 'buzhong',
    name: '补中益气汤',
    source: '《脾胃论》',
    subtitle: '补中益气，升阳举陷',
    category: '补益剂 · 补气升阳',
    indication: '脾胃气虚，中气下陷。症见食少体倦、少气懒言、面色萎黄、久泻脱肛、内脏下垂、舌淡脉虚。',
    composition: '黄芪18g，人参（或党参）9g，白术9g，当归9g，陈皮6g，升麻6g，柴胡6g，炙甘草9g。',
    herbs: [
      {
        role: 'jun',
        name: '黄芪',
        latin: 'Astragalus membranaceus',
        dosage: '18g',
        tcmAction: '大补脾胃之气，升阳固表，为方中主药。',
        modernPharmacology:
          '黄芪多糖、黄芪甲苷增强 T 细胞与 NK 细胞活性；促进干扰素生成，抗病毒；增强心肌收缩、改善心功能；对脏器下垂、慢性腹泻、易感冒等「气虚下陷」证候有现代应用基础。',
      },
      {
        role: 'chen',
        name: '人参',
        latin: 'Panax ginseng',
        dosage: '9g',
        tcmAction: '大补元气，与黄芪相须为用。',
        modernPharmacology:
          '见四君子汤人参条目；此处强调与升麻、柴胡配伍的「升提」协同，改善脏器位置与功能。',
      },
      {
        role: 'chen',
        name: '白术',
        latin: 'Atractylodes macrocephala',
        dosage: '9g',
        tcmAction: '健脾燥湿，助黄芪补中益气。',
        modernPharmacology:
          '健脾助运，改善慢性腹泻、吸收不良；与黄芪合用提高免疫球蛋白水平。',
      },
      {
        role: 'zuo',
        name: '当归',
        latin: 'Angelica sinensis',
        dosage: '9g',
        tcmAction: '养血和营，使气根于血，补而不滞。',
        modernPharmacology:
          '「补气必配养血」的现代诠释：改善微循环、促进组织修复，防止纯补气之壅滞。',
      },
      {
        role: 'zuo',
        name: '陈皮',
        latin: 'Citrus reticulata',
        dosage: '6g',
        tcmAction: '理气醒脾，使补而不滞。',
        modernPharmacology:
          '挥发油（柠檬烯等）促进消化液分泌，调节胃肠动力；消除「补药壅滞」之脘腹胀满。',
      },
      {
        role: 'shi',
        name: '升麻',
        latin: 'Cimicifuga foetida',
        dosage: '6g',
        tcmAction: '升举阳气，引药上行。',
        modernPharmacology:
          '升麻苷具有解热、抗炎、调节平滑肌作用；现代对其「升提」机制存争议，但临床对脏器下垂、脱肛的长期应用经验丰富；需注意大剂量可能致不良反应。',
      },
      {
        role: 'shi',
        name: '柴胡',
        latin: 'Bupleurum chinense',
        dosage: '6g',
        tcmAction: '升举少阳气，协升麻升阳举陷。',
        modernPharmacology:
          '小剂量升举阳气，与升麻相须；调节平滑肌张力，对内脏松弛、下垂的「功能」改善有研究探讨。',
      },
    ],
    pharmacology: {
      overview:
        '补中益气汤体现李东垣「甘温除热」「升阳举陷」学术思想。现代研究除免疫、胃肠调节外，对脏器下垂、慢性疲劳、术后功能恢复及部分 autoimmune 病「气虚」证候有广泛应用，升麻-柴胡的升提作用仍是研究热点与争议点。',
      mechanisms: [
        {
          title: '升阳举陷与脏器功能',
          points: [
            '改善胃下垂、子宫脱垂、脱肛等内脏下垂相关症状（配合功能锻炼）。',
            '增强平滑肌张力与结缔组织代谢，部分研究检测 collagen、 elastin 表达。',
            '对慢性腹泻、久痢脱肛的临床疗效有长期积累。',
          ],
        },
        {
          title: '免疫与抗疲劳',
          points: [
            '黄芪-人参配伍显著提高细胞免疫，用于反复感染、COPD 稳定期。',
            '改善慢性疲劳综合征、重症肌无力（辅助）的气虚证候。',
            '促进术后、产后体能恢复，缩短住院时间的部分观察。',
          ],
        },
        {
          title: '代谢与发热',
          points: [
            '「甘温除大热」用于气虚发热（低热、自汗、乏力），需与实热鉴别。',
            '调节血糖、改善糖尿病自主神经病变（胃轻瘫等）的辅助研究。',
            '对放疗后白细胞减少、乏力有协同保护趋势。',
          ],
        },
      ],
      activeCompounds: ['黄芪甲苷', '黄芪多糖', '人参皂苷', '升麻苷', '柴胡皂苷'],
      researchHighlights: [
        '对功能性消化不良合并内脏下垂的临床观察较多。',
        'COPD 稳定期减少急性加重次数的部分 RCT 支持。',
        '升麻-柴胡配伍的「升提」机制在动物模型中仍有不同结论，需理性看待。',
      ],
      modernApplications: [
        '胃下垂、子宫脱垂、脱肛',
        '慢性腹泻、久痢',
        '慢性疲劳、病后体虚',
        'COPD 稳定期、反复感冒（气虚）',
      ],
    },
    caseStudy: {
      summary:
        '患者男，52 岁，久泻 3 年，日行 3–4 次稀便，食后脘坠，体倦乏力，语音低微，舌淡胖、边有齿痕，脉细弱。辨证中气下陷，脾不升清。',
      outcome: '予补中益气汤加诃子、补骨脂，日 1 剂。2 周后便次减、质转稠；1 月后腹泻止，脘坠感明显减轻，续丸剂调理。',
    },
    preparation: {
      method: '文火煎煮',
      duration: '40–50 分钟',
      waterRatio: '1:8',
      dosage: '日 1 剂，分早晚温服',
      notes: ['升麻、柴胡用量不宜过大', '久泻者宜先调理再升提', '配合提肛、腹肌锻炼效佳'],
    },
    cautions: ['阴虚火旺、实热证者禁用', '高血压、肝阳上亢者慎用升麻、柴胡', '感冒期间停服'],
  },
];

export function getFormulaById(id: string): ClassicFormula | undefined {
  return CLASSIC_FORMULAS.find((f) => f.id === id);
}

export function getFormulaByIndex(i: number): ClassicFormula {
  const n = ((i % CLASSIC_FORMULAS.length) + CLASSIC_FORMULAS.length) % CLASSIC_FORMULAS.length;
  return CLASSIC_FORMULAS[n];
}
