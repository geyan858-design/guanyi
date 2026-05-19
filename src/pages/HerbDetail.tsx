import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { LocalOnlyHint } from '../components/LocalOnlyHint';
import { fetchHerbDetail, type HerbItem } from '../data/content';
import { isFavorited, toggleFavorite } from '../data/userActions';

type HerbDetailMeta = {
  nature: string;
  meridian: string;
  indication: string;
  caution: string;
  highlights: [string, string, string, string];
};

const DETAIL_META: Record<string, HerbDetailMeta> = {
  麻黄: {
    nature: '辛、微苦，温',
    meridian: '归肺、膀胱经',
    indication:
      '发汗解表，宣肺平喘，利水消肿。多用于风寒感冒（恶寒发热、无汗头痛）、肺气壅遏所致咳喘胸闷，以及风水浮肿、小便不利等证。常与桂枝、杏仁、甘草等配伍，以增强解表与平喘之效。',
    caution: '表虚自汗、阴虚盗汗者慎用；高血压及失眠人群用量需遵医嘱。',
    highlights: ['发汗', '平喘', '利水', '解表'],
  },
  桂枝: {
    nature: '辛、甘，温',
    meridian: '归心、肺、膀胱经',
    indication:
      '发汗解肌，温通经脉，助阳化气。常用于风寒表虚证（发热汗出、恶风）、寒凝经脉所致肢体疼痛、胸痹心悸，以及阳虚水停所致痰饮、心悸、小便不利等证。',
    caution: '外感热病高热及阴虚火旺者慎服；孕妇用药建议咨询专业医师。',
    highlights: ['解肌', '温经', '通阳', '化气'],
  },
  紫苏叶: {
    nature: '辛，温',
    meridian: '归肺、脾经',
    indication:
      '解表散寒，行气和胃。用于风寒感冒兼胸闷呕恶、咳嗽痰白等；亦可用于脾胃气滞所致脘腹胀满、恶心呕吐。临床亦常用于妊娠恶阻及鱼蟹中毒的辅助调理。',
    caution: '气虚多汗者慎用；长期大量服用需遵循医师指导。',
    highlights: ['散寒', '行气', '和胃', '安胎'],
  },
  荆芥: {
    nature: '辛，微温',
    meridian: '归肺、肝经',
    indication:
      '解表散风，透疹，消疮。适用于风寒或风热初起、头痛咽痒；麻疹初起透发不畅；疮疡初起兼表证等。炒炭后偏于止血，可用于便血、崩漏等出血证。',
    caution: '表虚自汗者慎用；血虚风动者使用前请咨询医师。',
    highlights: ['解表', '透疹', '止痒', '消疮'],
  },
  防风: {
    nature: '辛、甘，微温',
    meridian: '归膀胱、肝、脾经',
    indication:
      '祛风解表，胜湿止痛，止痉。用于外感风邪所致头痛身痛、恶风发热；风湿痹痛、肢节酸重；破伤风及小儿惊风等。兼具“风药之润剂”特点，常用于风寒风湿并见之证。',
    caution: '阴虚火旺、血虚痉挛者慎服；用量过大可能耗气伤阴。',
    highlights: ['祛风', '解表', '止痛', '止痉'],
  },
  石膏: {
    nature: '辛、甘，大寒',
    meridian: '归肺、胃经',
    indication:
      '清热泻火，除烦止渴。主治气分实热高热烦渴、汗出脉洪；肺热喘咳；胃火亢盛所致头痛牙痛、口舌生疮等。煅石膏外用可收湿敛疮、生肌，常用于湿疹、溃疡不敛。',
    caution: '脾胃虚寒、无实热者慎用；内服多先煎并遵循医嘱。',
    highlights: ['清热', '泻火', '除烦', '止渴'],
  },
  金银花: {
    nature: '甘，寒',
    meridian: '归肺、心、胃经',
    indication:
      '清热解毒，疏散风热。用于外感风热、温病初起咽痛口渴；痈肿疔疮、丹毒热毒；热毒血痢等。其性甘寒而不伤正，常用于多种“热毒”证候的基础配伍。',
    caution: '脾胃虚寒或腹泻人群慎服；长期连续服用需评估体质。',
    highlights: ['解毒', '散热', '消炎', '凉血'],
  },
  黄连: {
    nature: '苦，寒',
    meridian: '归心、肝、胃、大肠经',
    indication:
      '清热燥湿，泻火解毒。用于湿热痞满、呕吐吞酸、泻痢、黄疸；心火亢盛所致烦躁失眠、口舌生疮；胃火炽盛牙痛消谷善饥等。外用可治湿疹、耳道流脓等热毒证。',
    caution: '脾胃虚寒者慎服；不宜久服或大剂量使用。',
    highlights: ['燥湿', '泻火', '解毒', '清心'],
  },
  连翘: {
    nature: '苦，微寒',
    meridian: '归肺、心、小肠经',
    indication:
      '清热解毒，消肿散结，疏散风热。用于风热感冒、温病初起、咽喉肿痛；痈疽疔毒、瘰疬痰核；热淋涩痛等。常与金银花相须为用，增强清热解毒与散结之力。',
    caution: '脾胃虚弱者慎服；疮疡已溃而脓清者不宜久用。',
    highlights: ['解毒', '散结', '疏风', '消肿'],
  },
  青蒿: {
    nature: '苦、辛，寒',
    meridian: '归肝、胆经',
    indication:
      '清虚热，除骨蒸，解暑热，截疟，退黄。用于阴虚发热、夜热早凉、骨蒸劳热；暑热烦渴；疟疾寒热往来；湿热黄疸等。多后下或另煎取汁，避免久煎影响有效成分。',
    caution: '脾胃虚寒者慎服；退虚热多后下，不宜久煎。',
    highlights: ['退热', '截疟', '清暑', '退黄'],
  },
  香附: {
    nature: '辛、微苦、微甘，平',
    meridian: '归肝、脾、三焦经',
    indication:
      '疏肝解郁，理气宽中，调经止痛。用于肝郁气滞所致的胁肋胀痛、乳房胀痛、疝气疼痛；脾胃气滞之脘腹痞闷、胀满疼痛；以及月经不调、经闭痛经等。为妇科调经常用药，常与柴胡、川芎、当归等配伍。',
    caution: '气虚无滞、阴虚血热者慎服；孕妇用药请遵医嘱。',
    highlights: ['疏肝', '理气', '调经', '止痛'],
  },
  枳实: {
    nature: '苦、辛、酸，微寒',
    meridian: '归脾、胃经',
    indication:
      '破气消积，化痰散痞。用于胃肠积滞、湿热泻痢里急后重；痰阻气滞之胸痹、结胸；以及胃下垂、脱肛、子宫脱垂等脏器下垂属中气下陷兼气滞痰阻者，常配伍补气升阳药同用。',
    caution: '脾胃虚弱、孕妇及无气滞痰积者慎用；用量宜遵医嘱。',
    highlights: ['破气', '消积', '化痰', '散痞'],
  },
};

const DEFAULT_META: HerbDetailMeta = {
  nature: '辛、甘，平',
  meridian: '归肺、脾经',
  indication: '调和营卫，扶正祛邪。可用于常见亚健康调理，具体证型需由执业中医师辨证后决定。',
  caution: '请结合个人体质辨证使用，孕期及慢病人群建议先咨询执业中医师。',
  highlights: ['调和', '扶正', '祛邪', '养护'],
};

const HerbDetail: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const herbId = useMemo(() => searchParams.get('id'), [searchParams]);

  const [herb, setHerb] = useState<HerbItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);
  const [favored, setFavored] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchHerbDetail(herbId)
      .then((res) => {
        if (!mounted) return;
        setHerb(res.herb);
        setFetchError(res.fetchError);
        setUsedFallback(res.usedFallback);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [herbId]);

  useEffect(() => {
    if (!herb) return;
    isFavorited('herb', herb.id).then(setFavored);
  }, [herb]);

  const onToggleFavorite = async () => {
    if (!herb) return;
    const next = !favored;
    setFavored(next);
    await toggleFavorite(
      {
        entityType: 'herb',
        entityId: herb.id,
        title: herb.name,
      },
      next
    );
  };

  if (loading || !herb) {
    return (
      <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen">
        <p className="text-sm text-outline font-serif">正在加载本草详情…</p>
      </main>
    );
  }
  const detailMeta = DETAIL_META[herb.name] ?? DEFAULT_META;
  const mergedNature = herb.nature || detailMeta.nature;
  const mergedMeridian = herb.meridian || detailMeta.meridian;
  const mergedIndication = herb.indication || detailMeta.indication || herb.effect || herb.tag;
  const mergedCaution = herb.caution || detailMeta.caution;
  const mergedHighlights = herb.highlights || detailMeta.highlights;

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen space-y-8">
      <button
        type="button"
        onClick={() =>
          navigate(`/encyclopedia/cabinet/${encodeURIComponent(herb.category ?? '解表药')}`)
        }
        className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-serif"
      >
        <Icons.ChevronLeft size={16} />
        返回{herb.category ?? '解表药'}
      </button>
      <LocalOnlyHint />
      <DataStatusBanner fetchError={fetchError} usedFallback={usedFallback} />

      {/* Hero Section */}
      <section className="relative h-80 rounded-3xl overflow-hidden shadow-2xl">
        <img
          className="w-full h-full object-cover"
          alt={herb.name}
          referrerPolicy="no-referrer"
          src={herb.img}
          onError={(e) => {
            e.currentTarget.src =
              'https://lh3.googleusercontent.com/aida-public/AB6AXuBwV2drnDhyDHKEzTaaAyrHIdp7tnXmirnKdP-uEUqTyYDpepHkd2JZ_iWUsA8kbJOrJcBvFGQQ8dkqnTHdEspf1AKQORShBpHNHazHRZZO0Y3APBC2LTit1Zu4fGAQ3Q8ygu7PPvMbo7CX3CB76eYJPddLnMKiCJC4QYh9-COmwOEfYAPFIZYlj79Gt1WYZYuboylWh5Wwp53JwUE3eqhPa24TmS-fUUPqPEXNkQa5Z5SFKFabJIFbmNsASMPOGrRyUNXwvles4Mmn';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
          <div>
            <span className="text-primary-container font-bold tracking-widest uppercase text-xs mb-2 block">
              {herb.tag || herb.effect || herb.category || '本草'}
            </span>
            <h2 className="text-5xl font-serif font-bold text-white tracking-tighter">{herb.name}</h2>
            <p className="text-white/70 font-serif italic text-sm mt-1">{herb.latin}</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onToggleFavorite}
              className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              aria-label="收藏"
            >
              <Icons.Heart size={24} className={favored ? 'fill-white' : ''} />
            </button>
            <button
              type="button"
              className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              aria-label="分享"
            >
              <Icons.Share2 size={24} />
            </button>
          </div>
        </div>
      </section>

      {usedFallback && (
        <p className="text-xs text-outline font-serif">
          以下性味、主治等为通用示意内容；临床用药请以药典与执业医师指导为准。
        </p>
      )}

      {/* Nature & Flavor */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 bg-primary rounded-full"></div>
            <h3 className="text-xl font-bold font-serif">性味归经</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
              <span className="text-sm font-bold font-serif text-on-surface-variant">性味</span>
              <span className="text-primary font-bold font-serif">{mergedNature}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
              <span className="text-sm font-bold font-serif text-on-surface-variant">归经</span>
              <span className="text-primary font-bold font-serif">{mergedMeridian}</span>
            </div>
          </div>
        </div>
        <div className="relative aspect-square bg-surface-container rounded-full flex items-center justify-center p-8">
          <div className="absolute inset-0 opacity-5 parchment-texture"></div>
          <div className="relative w-full h-full border border-outline-variant/30 rounded-full flex items-center justify-center">
            <div className="absolute w-3/4 h-3/4 border border-outline-variant/30 rounded-full"></div>
            <div className="absolute w-1/2 h-1/2 border border-outline-variant/30 rounded-full"></div>
            <svg className="w-full h-full -rotate-90 overflow-visible">
              <polygon
                points="50,10 90,40 80,80 20,80 10,40"
                className="fill-primary/20 stroke-primary stroke-2"
                style={{ transform: 'scale(1.2)', transformOrigin: 'center' }}
              />
            </svg>
            <div className="absolute top-0 text-[10px] font-bold text-outline uppercase tracking-widest">{mergedHighlights[0]}</div>
            <div className="absolute right-0 text-[10px] font-bold text-outline uppercase tracking-widest">{mergedHighlights[1]}</div>
            <div className="absolute bottom-0 text-[10px] font-bold text-outline uppercase tracking-widest">{mergedHighlights[2]}</div>
            <div className="absolute left-0 text-[10px] font-bold text-outline uppercase tracking-widest">{mergedHighlights[3]}</div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-primary rounded-full"></div>
          <h3 className="text-xl font-bold font-serif">功能主治</h3>
        </div>
        <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-5">
            <Icons.ShieldCheck size={120} />
          </div>
          <p className="text-on-surface-variant leading-relaxed font-serif text-lg relative z-10">
            {mergedIndication}
          </p>
        </div>
      </section>

      <section className="bg-error/5 p-6 rounded-2xl border border-error/20 flex gap-4 items-start">
        <Icons.AlertCircle className="text-error flex-shrink-0" size={24} />
        <div className="space-y-1">
          <h4 className="font-bold text-error font-serif">使用禁忌</h4>
          <p className="text-sm text-on-error-container/80 font-serif">
            {mergedCaution}
          </p>
        </div>
      </section>

    </main>
  );
};

export default HerbDetail;
