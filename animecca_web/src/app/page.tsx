import { MeccaExplorer } from "@/components/mecca-explorer";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Animecca ホーム">
          <span className="brand-mark">A</span>
          <span>Animecca</span>
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#explore">聖地を探す</a>
          <a href="#register">聖地を登録</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">ANIME × PLACE × MEMORY</p>
          <h1>
            あのシーンの場所へ、
            <span>迷わず会いに行こう。</span>
          </h1>
          <p className="hero-description">
            作品名、話数、タイムコードと現地情報をひとつに。
            Animeccaは、アニメの記憶と現実の風景をつなぐ聖地巡礼アプリです。
          </p>
          <a className="primary-link" href="#explore">
            聖地を探してみる
          </a>
        </div>
        <div className="hero-visual" aria-label="聖地データの表示例">
          <div className="scene-heading">
            <span>SCENE INDEX</span>
            <small>3 LOCATIONS</small>
          </div>
          <div className="scene-entry active-scene">
            <span>01</span>
            <div>
              <strong>物語の場所を発見</strong>
              <small>Episode 08 · 12:34</small>
            </div>
            <b>35.68°</b>
          </div>
          <div className="scene-entry">
            <span>02</span>
            <div>
              <strong>シーンと現地を照合</strong>
              <small>Episode 03 · 06:18</small>
            </div>
            <b>36.01°</b>
          </div>
          <div className="scene-entry">
            <span>03</span>
            <div>
              <strong>次の旅へ保存</strong>
              <small>Episode 11 · 18:02</small>
            </div>
            <b>34.28°</b>
          </div>
        </div>
      </section>

      <section className="feature-strip" aria-label="Animeccaの特徴">
        <div>
          <strong>話数・時間</strong>
          <span>どのシーンかすぐ分かる</span>
        </div>
        <div>
          <strong>現地情報</strong>
          <span>住所と座標をひとまとめ</span>
        </div>
        <div>
          <strong>みんなで共有</strong>
          <span>新しい聖地を登録できる</span>
        </div>
      </section>

      <MeccaExplorer />

      <footer>
        <span className="brand footer-brand">
          <span className="brand-mark">A</span>
          Animecca
        </span>
        <p>アニメの記憶を、旅の目的地へ。</p>
      </footer>
    </main>
  );
}
