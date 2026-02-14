type Card = {
  title: string;
  body: string[];
};

type Feature = {
  label: string;
  value: string;
};

const heroChips = ["沖 早織", "Women’s Empowerment Partners", "Empower / Enable / Elevate"];

const challengeChips = ["女性社員の意識", "ロールモデル不足", "管理職（男性）の意識"];

const strengths = [
  "顧客体験設計",
  "新規事業",
  "グローバル交渉",
  "人材育成",
  "組織変革",
  "復職・転職支援",
];

const careerCards: Card[] = [
  {
    title: "主な職歴（抜粋）",
    body: [
      "スターバックス コーヒージャパン：マーケティング部 グループマネジャー",
      "ティファニー・アンド・カンパニー・ジャパン：GM（CX / Relations / 新規事業）",
      "スウォッチグループ ジャパン（オメガ）：事業本部長",
      "ダミアーニジャパン：代表取締役 CEO",
    ],
  },
  {
    title: "ライフイベント",
    body: ["結婚", "出産・育児", "復職と役割拡張"],
  },
];

const approach = [
  "メンタリング：1on1・グループで伴走し、行動を継続可能にする",
  "強みの言語化：価値観と資質を可視化し、役割へ接続する",
  "ゴール設計：短期KPIと中長期ビジョンを接続する",
  "実績作り：小さな成功を積み上げ、再現可能な成果にする",
  "組織貢献：役割拡張と影響範囲の拡大で評価につなげる",
  "上司育成：管理職側の育成スキルと対話力を強化する",
];

const services: Card[] = [
  {
    title: "Mentoring",
    body: [
      "女性リーダー育成メンタリング（個別・グループ）",
      "3〜6ヶ月で強み診断 → 実践 → 振り返りを設計",
    ],
  },
  {
    title: "Counseling",
    body: [
      "キャリア個別相談（現状整理・目標設定・行動設計）",
      "再就職・転職支援（書類添削・面接・実績ストーリー設計）",
    ],
  },
  {
    title: "Corporate",
    body: [
      "女性活躍推進プログラム、管理職研修、離職防止支援",
      "評価制度運用と心理的安全性の実装まで支援",
    ],
  },
  {
    title: "Courses",
    body: [
      "キャリアデザイン講座（女性限定）",
      "復職準備・自信回復・転職準備の講座運営",
    ],
  },
];

const skillLevels: Card[] = [
  {
    title: "LEVEL 1 初級",
    body: ["社内調整力", "プロジェクト実行力", "英語プレゼン（初級）"],
  },
  {
    title: "LEVEL 2 中級",
    body: ["リーダーシップ", "チームマネジメント", "人材育成", "本社交渉", "英語プレゼン（中級）"],
  },
  {
    title: "LEVEL 3 上級",
    body: ["ビジネス交渉力", "組織構築力", "PL管理", "ステークホルダー管理", "後継者育成"],
  },
];

const outcomes: Feature[] = [
  { label: "離職率", value: "低下" },
  { label: "エンゲージメント", value: "向上" },
  { label: "女性登用", value: "促進" },
  { label: "心理的安全性", value: "強化" },
];

function DotList({ items }: { items: string[] }) {
  return (
    <ul className="dot-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function CardGrid({ cards, columns = "two" }: { cards: Card[]; columns?: "two" | "three" }) {
  return (
    <div className={`card-grid card-grid-${columns}`}>
      {cards.map((card) => (
        <article key={card.title} className="glass-card">
          <h3>{card.title}</h3>
          <DotList items={card.body} />
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="page">
      <div className="bg-layer" aria-hidden="true">
        <div className="bg-orb bg-orb-a" />
        <div className="bg-orb bg-orb-b" />
        <div className="bg-orb bg-orb-c" />
      </div>

      <header className="topbar">
        <span className="brand">WEP</span>
        <nav>
          <a href="#services">Services</a>
          <a href="#program">Program</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero section-block">
        <p className="eyebrow">Women’s Empowerment Partners</p>
        <h1>
          自分らしいリーダーシップで、
          <br />
          キャリアと組織の未来を動かす。
        </h1>
        <p className="lead">
          女性が安心・希望・達成感を持って働ける職場を増やすために、個人の強みと言語化、実践、成果定着までを伴走します。
        </p>
        <div className="chip-row">
          {heroChips.map((chip) => (
            <span key={chip} className="chip">
              {chip}
            </span>
          ))}
        </div>
      </section>

      <section className="section-block split">
        <div>
          <h2>経験・職歴 / 強み領域</h2>
          <p>
            ラグジュアリー・小売・グローバル環境での事業推進経験を活かし、女性リーダー育成を実務に接続する支援へ変換します。
          </p>
          <div className="chip-row compact">
            {strengths.map((item) => (
              <span key={item} className="chip chip-soft">
                {item}
              </span>
            ))}
          </div>
        </div>
        <CardGrid cards={careerCards} />
      </section>

      <section className="section-block" id="program">
        <h2>女性活躍推進における課題</h2>
        <div className="chip-row compact">
          {challengeChips.map((item) => (
            <span key={item} className="chip chip-strong">
              {item}
            </span>
          ))}
        </div>
        <div className="panel">
          <h3>Approach</h3>
          <p className="panel-text">個の強みを起点に、成果と自信を同時に積み上げる実践型プログラム</p>
          <DotList items={approach} />
        </div>
      </section>

      <section className="section-block" id="services">
        <h2>提供サービス</h2>
        <p>個人向け・法人向け・学習コミュニティまで、課題に合わせて設計します。</p>
        <CardGrid cards={services} columns="two" />
      </section>

      <section className="section-block">
        <h2>キャリア構築に必要なスキルアップ（レベル別）</h2>
        <CardGrid cards={skillLevels} columns="three" />
      </section>

      <section className="section-block stats-wrap">
        <div>
          <h2>法人導入で期待される効果</h2>
          <p>1〜3ヶ月の短期集中導入にも対応。診断・レポーティングのオプションも提供します。</p>
        </div>
        <div className="stats-grid">
          {outcomes.map((item) => (
            <article key={item.label} className="stat-card">
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block cta-block" id="contact">
        <h2>お問い合わせ</h2>
        <p>フォーム、メール、LINEなど導線を設定すればそのまま企業サイトとして公開できます。</p>
        <div className="cta-actions">
          <a href="#contact">
            相談する
          </a>
          <a href="#services" className="ghost">
            資料請求
          </a>
        </div>
      </section>
    </main>
  );
}
