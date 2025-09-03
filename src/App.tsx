import React, { useEffect, useMemo, useState } from "react";

// === 中1数学 1日1問1答 Webアプリ ===
// 単一ファイルで動く React コンポーネント。
// • Tailwind で最小限のスタイル
// • localStorage で進捗保存
// • 「きょうの1問」/「ブラウズ」/「統計」/「設定」タブ
// • 30日分の問題バンク（中1範囲を網羅）

const APP_KEY = "mid1_oneaday_v1";

const QUESTION_BANK = [
  // Day 1〜5：正の数・負の数
  {
    id: 1,
    day: 1,
    topic: "正負の数",
    q: "-3 + 5 を計算せよ。",
    a: "2",
    hint: "数直線や符号の足し算のルールを意識。",
  },
  {
    id: 2,
    day: 2,
    topic: "正負の数",
    q: "(-4) - (-7) を計算せよ。",
    a: "3",
    hint: "マイナスの引き算は符号を反転。",
  },
  {
    id: 3,
    day: 3,
    topic: "正負の数",
    q: "(-2) × 6 を計算せよ。",
    a: "-12",
    hint: "負×正=負。",
  },
  {
    id: 4,
    day: 4,
    topic: "正負の数",
    q: "(-36) ÷ (-9) を計算せよ。",
    a: "4",
    hint: "負÷負=正。",
  },
  {
    id: 5,
    day: 5,
    topic: "正負の数",
    q: "絶対値が 8 の数をすべて答えよ。",
    a: "8, -8",
    hint: "|x|=8 の解。",
  },

  // Day 6〜10：文字と式
  {
    id: 6,
    day: 6,
    topic: "文字式",
    q: "a=3, b=-2 のとき、 2a - 3b の値を求めよ。",
    a: "12",
    hint: "代入→計算。",
  },
  {
    id: 7,
    day: 7,
    topic: "文字式",
    q: "同類項をまとめよ： 3x + 5 - 2x + 7",
    a: "x + 12",
    hint: "x項と定数項に分ける。",
  },
  {
    id: 8,
    day: 8,
    topic: "文字式",
    q: "(2x) × (3x) を計算せよ。",
    a: "6x^2",
    hint: "係数×係数、文字は指数法則。",
  },
  {
    id: 9,
    day: 9,
    topic: "文字式",
    q: "x=-4 のとき、 x^2 - 3x の値を求めよ。",
    a: "28",
    hint: "(-4)^2 と -3(-4)。",
  },
  {
    id: 10,
    day: 10,
    topic: "展開・乗法",
    q: "(x + 2)(x - 5) を展開せよ。",
    a: "x^2 - 3x - 10",
    hint: "FOIL（分配法則）。",
  },

  // Day 11〜15：一次方程式
  {
    id: 11,
    day: 11,
    topic: "一次方程式",
    q: "3x + 5 = 11 を解け。",
    a: "x = 2",
    hint: "移項→割り算。",
  },
  {
    id: 12,
    day: 12,
    topic: "一次方程式",
    q: "5x - 2 = 18 を解け。",
    a: "x = 4",
    hint: "両辺に+2→÷5。",
  },
  {
    id: 13,
    day: 13,
    topic: "一次方程式",
    q: "x/3 + 4 = 7 を解け。",
    a: "x = 9",
    hint: "-4→×3。",
  },
  {
    id: 14,
    day: 14,
    topic: "一次方程式",
    q: "4(x - 2) = 12 を解け。",
    a: "x = 5",
    hint: "÷4→+2。",
  },
  {
    id: 15,
    day: 15,
    topic: "文章題→方程式",
    q: "「ある数に5を加えると17になる」その数を求めよ。",
    a: "12",
    hint: "n+5=17。",
  },

  // Day 16〜20：比例・反比例
  {
    id: 16,
    day: 16,
    topic: "比例",
    q: "y=3x のとき、x=5 のときの y を求めよ。",
    a: "15",
    hint: "代入。",
  },
  {
    id: 17,
    day: 17,
    topic: "比例",
    q: "y=-2x の比例定数を答えよ。",
    a: "-2",
    hint: "y=kx の k。",
  },
  {
    id: 18,
    day: 18,
    topic: "反比例",
    q: "y=12/x のとき、x=-4 のときの y を求めよ。",
    a: "-3",
    hint: "12/(-4)。",
  },
  {
    id: 19,
    day: 19,
    topic: "比例・座標",
    q: "比例 y=2x のグラフで、点 (3, y) の y を求めよ。",
    a: "6",
    hint: "y=2×3。",
  },
  {
    id: 20,
    day: 20,
    topic: "反比例・座標",
    q: "反比例 y=6/x のグラフで、点 (x, -2) の x を求めよ。",
    a: "-3",
    hint: "-2=6/x。",
  },

  // Day 21〜25：平面図形
  {
    id: 21,
    day: 21,
    topic: "平面図形",
    q: "三角形の内角の和は何度か。",
    a: "180°",
    hint: "外角定理からも導ける。",
  },
  {
    id: 22,
    day: 22,
    topic: "平面図形",
    q: "正三角形の1つの内角の大きさは何度か。",
    a: "60°",
    hint: "等分割。",
  },
  {
    id: 23,
    day: 23,
    topic: "平面図形",
    q: "三角形の内角が 50°, x°, 80° のとき、x を求めよ。",
    a: "50°",
    hint: "内角和 180°。",
  },
  {
    id: 24,
    day: 24,
    topic: "円・面積",
    q: "半径5cm の円の面積を求めよ（円周率は3.14）。",
    a: "78.5 cm^2",
    hint: "πr^2=3.14×25。",
  },
  {
    id: 25,
    day: 25,
    topic: "円・周長",
    q: "直径12cm の円の周の長さを求めよ（円周率は3.14）。",
    a: "37.68 cm",
    hint: "πd=3.14×12。",
  },

  // Day 26〜28：空間図形
  {
    id: 26,
    day: 26,
    topic: "空間図形",
    q: "立方体の 面の数・辺の数・頂点の数 を答えよ。",
    a: "面6・辺12・頂点8",
    hint: "正六面体。",
  },
  {
    id: 27,
    day: 27,
    topic: "立体・体積",
    q: "半径3cm, 高さ10cm の円柱の体積（π=3.14）を求めよ。",
    a: "282.6 cm^3",
    hint: "πr^2h=3.14×9×10。",
  },
  {
    id: 28,
    day: 28,
    topic: "平面図形",
    q: "底辺8cm, 高さ6cm の三角形の面積を求めよ。",
    a: "24 cm^2",
    hint: "(底×高)/2。",
  },

  // Day 29〜30：資料の活用
  {
    id: 29,
    day: 29,
    topic: "資料の活用",
    q: "データ 5, 7, 8, 10, 10 の平均を求めよ。",
    a: "8",
    hint: "合計40÷5。",
  },
  {
    id: 30,
    day: 30,
    topic: "資料の活用",
    q: "データ 2, 4, 4, 5, 7, 7, 7, 8 の最頻値（モード）を答えよ。",
    a: "7",
    hint: "最も多い値。",
  },
];

// 型
type QA = {
  id: number;
  day: number;
  topic: string;
  q: string;
  a: string;
  hint?: string;
};

type Progress = {
  // questionId -> {status, lastAnsweredAt}
  [id: number]: {
    status: "unseen" | "correct" | "incorrect";
    lastAnsweredAt: string | null;
  };
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(APP_KEY);
    if (!raw)
      return {
        startDate: new Date().toISOString().slice(0, 10),
        progress: {} as Progress,
      };
    const obj = JSON.parse(raw);
    return {
      startDate: obj.startDate ?? new Date().toISOString().slice(0, 10),
      progress: (obj.progress ?? {}) as Progress,
    };
  } catch {
    return {
      startDate: new Date().toISOString().slice(0, 10),
      progress: {} as Progress,
    };
  }
};

const saveState = (state: { startDate: string; progress: Progress }) => {
  localStorage.setItem(APP_KEY, JSON.stringify(state));
};

const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-gray-600 border-gray-300 bg-white/60">
    {children}
  </span>
);

const SectionCard: React.FC<{
  title: string;
  children: React.ReactNode;
  right?: React.ReactNode;
}> = ({ title, children, right }) => (
  <div className="rounded-2xl shadow-sm border border-gray-200 bg-white p-4">
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold">{title}</h2>
      {right}
    </div>
    <div className="mt-3">{children}</div>
  </div>
);

const ProgressBar: React.FC<{ done: number; total: number }> = ({
  done,
  total,
}) => {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div>
      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-3 bg-gray-400" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-1 text-xs text-gray-600">
        {done}/{total}（{pct}%）完了
      </div>
    </div>
  );
};

const QCard: React.FC<{
  qa: QA;
  status?: "unseen" | "correct" | "incorrect";
  onMark: (s: "correct" | "incorrect") => void;
}> = ({ qa, status = "unseen", onMark }) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="rounded-2xl border border-gray-200 p-4 bg-white">
      <div className="flex items-center gap-2 mb-2">
        <Tag>{qa.topic}</Tag>
        <Tag>Day {qa.day}</Tag>
        <span
          className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
            status === "correct"
              ? "bg-green-50 text-green-700 border border-green-200"
              : status === "incorrect"
              ? "bg-red-50 text-red-700 border border-red-200"
              : "bg-gray-50 text-gray-700 border border-gray-200"
          }`}
        >
          {status === "unseen"
            ? "未回答"
            : status === "correct"
            ? "正解"
            : "不正解"}
        </span>
      </div>
      <div className="text-base leading-relaxed whitespace-pre-wrap">
        {qa.q}
      </div>
      {qa.hint && (
        <details className="mt-3 text-sm text-gray-600">
          <summary className="cursor-pointer select-none">ヒントを見る</summary>
          <div className="mt-1">{qa.hint}</div>
        </details>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {!revealed ? (
          <button
            className="px-3 py-1.5 rounded-xl bg-gray-900 text-white hover:opacity-90"
            onClick={() => setRevealed(true)}
          >
            答えを表示
          </button>
        ) : (
          <div className="w-full">
            <div className="rounded-xl border border-gray-200 p-3 bg-gray-50">
              <div className="text-xs text-gray-500 mb-1">解答</div>
              <div className="text-base">{qa.a}</div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white hover:opacity-90"
                onClick={() => onMark("correct")}
              >
                正解として記録
              </button>
              <button
                className="px-3 py-1.5 rounded-xl bg-rose-600 text-white hover:opacity-90"
                onClick={() => onMark("incorrect")}
              >
                不正解として記録
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Tabs: React.FC<{
  value: string;
  onChange: (v: string) => void;
  items: { value: string; label: string }[];
}> = ({ value, onChange, items }) => (
  <div className="inline-flex rounded-2xl border border-gray-200 overflow-hidden">
    {items.map((it) => (
      <button
        key={it.value}
        className={`px-4 py-2 text-sm ${
          value === it.value
            ? "bg-gray-900 text-white"
            : "bg-white text-gray-800 hover:bg-gray-50"
        }`}
        onClick={() => onChange(it.value)}
      >
        {it.label}
      </button>
    ))}
  </div>
);

function dateToYMD(d: Date) {
  return d.toISOString().slice(0, 10);
}
function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

export default function App() {
  const [{ startDate, progress }, setState] = useState(loadState());
  const [tab, setTab] = useState("today");
  const [today, setToday] = useState(() => new Date());

  // Asia/Tokyo前提で 00:00 切替を想定。環境依存を避けるため単純に現在時刻を使う。
  useEffect(() => {
    const id = setInterval(() => setToday(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  // きょうの Day を計算（startDate からの経過日数 % 30）
  const start = useMemo(() => new Date(startDate + "T00:00:00"), [startDate]);
  const diffDays = useMemo(
    () =>
      Math.floor(
        (+new Date(dateToYMD(today) + "T00:00:00") - +start) /
          (1000 * 60 * 60 * 24)
      ),
    [today, start]
  );
  const todayDay =
    ((diffDays % QUESTION_BANK.length) + QUESTION_BANK.length) %
    QUESTION_BANK.length; // 0-based index
  const todayQA = QUESTION_BANK[todayDay];

  const correctCount = useMemo(
    () => Object.values(progress).filter((p) => p.status === "correct").length,
    [progress]
  );

  useEffect(() => {
    saveState({ startDate, progress });
  }, [startDate, progress]);

  const mark = (id: number, status: "correct" | "incorrect") => {
    setState((s) => ({
      ...s,
      progress: {
        ...s.progress,
        [id]: { status, lastAnsweredAt: new Date().toISOString() },
      },
    }));
  };

  const resetProgress = () => {
    if (!confirm("進捗をリセットします。よろしいですか？")) return;
    setState((s) => ({ ...s, progress: {} }));
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify({ startDate, progress }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `oneaday_progress_${dateToYMD(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result));
        if (obj && typeof obj === "object" && obj.progress) {
          setState({
            startDate: obj.startDate ?? startDate,
            progress: obj.progress,
          });
        } else {
          alert("不正なファイルです");
        }
      } catch {
        alert("読み込みに失敗しました");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">中1数学｜1日1問1答</h1>
            <p className="text-sm text-gray-600">
              効率よく基礎を網羅。きょうの1問で確実に積み上げ。
            </p>
          </div>
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              { value: "today", label: "きょうの1問" },
              { value: "browse", label: "ブラウズ" },
              { value: "stats", label: "統計" },
              { value: "settings", label: "設定" },
            ]}
          />
        </header>

        {/* Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          <SectionCard title="進捗">
            <ProgressBar done={correctCount} total={QUESTION_BANK.length} />
          </SectionCard>
          <SectionCard title="開始日" right={<Tag>{startDate}</Tag>}>
            <div className="text-sm text-gray-600">
              開始日から日数で「きょうの1問」を自動選定します。
            </div>
          </SectionCard>
          <SectionCard
            title="総問題数"
            right={<Tag>{QUESTION_BANK.length} 問</Tag>}
          >
            <div className="text-sm text-gray-600">
              30日で一周。月替わり運用にも最適。
            </div>
          </SectionCard>
        </div>

        {/* Tabs content */}
        {tab === "today" && todayQA && (
          <SectionCard
            title={`きょうの1問（Day ${todayQA.day}）`}
            right={<Tag>{dateToYMD(today)}</Tag>}
          >
            <QCard
              qa={todayQA}
              status={progress[todayQA.id]?.status}
              onMark={(s) => mark(todayQA.id, s)}
            />
            <div className="mt-4 flex justify-between text-sm text-gray-600">
              <div>
                開始日：{startDate}（{diffDays} 日経過）
              </div>
              <div>
                次の出題日候補：Day{" "}
                {(todayDay + 1) % QUESTION_BANK.length === 0
                  ? 30
                  : (todayDay + 1) % QUESTION_BANK.length}
              </div>
            </div>
          </SectionCard>
        )}

        {tab === "browse" && (
          <SectionCard title="全問題をブラウズ">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {QUESTION_BANK.map((qa) => (
                <QCard
                  key={qa.id}
                  qa={qa}
                  status={progress[qa.id]?.status}
                  onMark={(s) => mark(qa.id, s)}
                />
              ))}
            </div>
          </SectionCard>
        )}

        {tab === "stats" && (
          <SectionCard title="統計">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-gray-200 p-4 bg-white">
                <div className="text-sm text-gray-500 mb-1">全体</div>
                <div className="text-3xl font-semibold">
                  {correctCount} / {QUESTION_BANK.length} 正解
                </div>
                <div className="mt-3">
                  <ProgressBar
                    done={correctCount}
                    total={QUESTION_BANK.length}
                  />
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 p-4 bg-white">
                <div className="text-sm text-gray-500 mb-2">分野別 正解数</div>
                <ul className="space-y-2">
                  {Object.entries(
                    QUESTION_BANK.reduce((acc: Record<string, number>, qa) => {
                      const ok = progress[qa.id]?.status === "correct" ? 1 : 0;
                      acc[qa.topic] = (acc[qa.topic] ?? 0) + ok;
                      return acc;
                    }, {})
                  ).map(([topic, cnt]) => (
                    <li key={topic} className="flex items-center gap-2">
                      <Tag>{topic}</Tag>
                      <span className="text-sm">{cnt} 問 正解</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SectionCard>
        )}

        {tab === "settings" && (
          <SectionCard title="設定">
            <div className="space-y-6">
              <div>
                <div className="text-sm font-medium mb-1">開始日</div>
                <input
                  type="date"
                  className="px-3 py-2 rounded-xl border border-gray-300"
                  value={startDate}
                  onChange={(e) =>
                    setState((s) => ({ ...s, startDate: e.target.value }))
                  }
                />
                <p className="text-xs text-gray-500 mt-1">
                  開始日を変更すると「きょうの1問」の Day が変わります。
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="px-3 py-2 rounded-xl border border-gray-300 hover:bg-gray-50"
                  onClick={exportJSON}
                >
                  進捗をエクスポート
                </button>
                <label className="px-3 py-2 rounded-xl border border-gray-300 hover:bg-gray-50 cursor-pointer">
                  進捗をインポート
                  <input
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) importJSON(f);
                    }}
                  />
                </label>
                <button
                  className="ml-auto px-3 py-2 rounded-xl bg-white text-rose-600 border border-rose-200 hover:bg-rose-50"
                  onClick={resetProgress}
                >
                  進捗をリセット
                </button>
              </div>

              <div className="text-xs text-gray-500">
                バージョン: v1.0 / ローカル保存のみ（サインイン不要）。
              </div>
            </div>
          </SectionCard>
        )}

        <footer className="mt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} One‑a‑Day Math for JHS1. Made with ❤
        </footer>
      </div>
    </div>
  );
}
