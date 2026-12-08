import React from "react";
import { RISK_IT_ALL_NEWSPAPER, RiskItAllNewspaperConfig } from "../../data/risk-it-all-newspaper";

interface RiskItAllNewspaperTemplateProps {
  photos: string[];
  config?: RiskItAllNewspaperConfig;
  date?: string;
  title?: string;
  transparent?: boolean;
}

const RiskItAllNewspaperTemplate: React.FC<RiskItAllNewspaperTemplateProps> = ({ photos, config = RISK_IT_ALL_NEWSPAPER, date, title, transparent = false }) => {
  const displayDate = date ?? config.metaBar.right;
  const displayTitle = title ?? config.mainTitle;

  const photo1 = photos[0];
  const photo2 = photos[1];

  return (
    <div className={`ria-preview ${transparent ? "ria-preview--transparent" : ""}`}>
      <style>{`
        .ria-preview {
          position: relative;
          width: 1080px;
          height: 1920px;
          overflow: hidden;
          background-color: #f4f1ea;
          background-image:
            radial-gradient(circle at 18% 15%, rgba(255,255,255,0.65), transparent 55%),
            repeating-linear-gradient(
              0deg,
              rgba(0,0,0,0.02) 0px,
              transparent 1px,
              transparent 4px
            );
          color: #141414;
          font-family: "Times New Roman", Georgia, serif;
          box-sizing: border-box;
          padding: 26px 34px 22px;
        }

        .ria-preview--transparent {
          background-color: transparent !important;
          background-image: none !important;
        }

        .ria-page {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-sizing: border-box;
        }

        /* Top Masthead Bar */
        .ria-top-bar {
          display: grid;
          grid-template-columns: 128px 104px 1fr 112px 120px;
          align-items: center;
          gap: 10px;
          padding-bottom: 10px;
          border-bottom: 2px solid #181818;
        }

        .ria-box-badge {
          border: 1.5px solid #181818;
          padding: 4px 6px;
          text-align: center;
          line-height: 1.05;
          font-family: Arial, Helvetica, sans-serif;
          font-weight: 800;
          text-transform: uppercase;
        }

        .ria-box-badge span {
          display: block;
          font-size: 11px;
          letter-spacing: 0.4px;
        }

        .ria-box-badge strong {
          display: block;
          font-size: 15px;
          margin-top: 2px;
        }

        .ria-breaking-text {
          text-align: center;
          font-family: Arial, Helvetica, sans-serif;
          font-weight: 900;
          text-transform: uppercase;
          line-height: 0.98;
        }

        .ria-breaking-text span {
          display: block;
          font-size: 14px;
          letter-spacing: 0.6px;
        }

        .ria-breaking-text strong {
          display: block;
          font-size: 20px;
          letter-spacing: 0.4px;
        }

        .ria-masthead-center {
          text-align: center;
          line-height: 1;
        }

        .ria-masthead-name {
          margin: 0;
          font-family: "Palatino Linotype", "Book Antiqua", Georgia, serif;
          font-size: 46px;
          font-weight: 900;
          letter-spacing: -0.8px;
          color: #111;
        }

        .ria-masthead-sub {
          margin: 3px 0 0;
          font-family: Georgia, serif;
          font-style: italic;
          font-size: 13px;
          color: #222;
        }

        /* Hero Script Title */
        .ria-hero-title-wrap {
          text-align: center;
          padding: 4px 0 6px;
        }

        .ria-hero-title {
          margin: 0;
          font-family: "Brush Script MT", "Segoe Script", "Snell Roundhand", cursive;
          font-size: 148px;
          font-weight: 400;
          line-height: 0.88;
          letter-spacing: -1px;
          color: #121212;
        }

        /* Meta Sub-bar */
        .ria-meta-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 2px solid #181818;
          border-bottom: 2px solid #181818;
          padding: 7px 4px;
          font-family: Georgia, serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        /* Photo 1 Ornate Frame */
        .ria-photo1-outer {
          margin-top: 12px;
          padding: 12px;
          border: 2px solid #181818;
          background:
            repeating-radial-gradient(
              circle at 0 0,
              transparent 0,
              transparent 6px,
              #181818 6px,
              #181818 8px
            );
        }

        .ria-photo1-inner {
          position: relative;
          width: 100%;
          border: 2px solid #181818;
          background: #dad4c7;
          overflow: hidden;
        }

        .ria-photo1-inner img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: cover;
        }

        .ria-caption-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #141414;
          color: #f4f1ea;
          padding: 6px 12px;
          margin-top: 8px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
        }

        /* Section Header Strip */
        .ria-section-strip {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 14px;
          padding-bottom: 8px;
          border-bottom: 2px solid #181818;
        }

        .ria-section-title {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 26px;
          font-weight: 900;
          letter-spacing: 0.4px;
          text-transform: uppercase;
        }

        .ria-section-badge {
          border: 1.5px solid #181818;
          padding: 4px 10px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.8px;
          white-space: nowrap;
        }

        /* 3-Column Bottom Editorial Grid */
        .ria-bottom-grid {
          display: grid;
          grid-template-columns: 280px 1fr 270px;
          gap: 18px;
          margin-top: 12px;
          flex: 1;
          align-items: stretch;
        }

        .ria-col-left {
          border-right: 1px solid #333;
          padding-right: 14px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .ria-body-copy {
          margin: 0;
          font-size: 13.5px;
          line-height: 1.38;
          text-align: justify;
          color: #1a1a1a;
        }

        .ria-album-card {
          margin-top: 10px;
          border: 2px solid #181818;
          padding: 10px 12px;
          text-align: center;
          background: #faf8f3;
        }

        .ria-album-artist {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .ria-album-script {
          margin: 4px 0 2px;
          font-family: "Brush Script MT", "Segoe Script", cursive;
          font-size: 42px;
          line-height: 0.95;
        }

        .ria-album-sub {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
          border-bottom: 1px solid #222;
          padding-bottom: 8px;
          margin-bottom: 8px;
        }

        .ria-lyric-quote {
          font-style: italic;
          font-size: 14px;
          line-height: 1.35;
        }

        .ria-col-center {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .ria-photo2-wrap {
          position: relative;
          width: 100%;
          border: 2px solid #181818;
          background: #dad4c7;
          overflow: hidden;
        }

        .ria-photo2-wrap img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: cover;
        }

        .ria-photo2-caption {
          background: #141414;
          color: #f4f1ea;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          font-weight: 800;
          text-align: center;
          padding: 5px 8px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          margin-top: 6px;
        }

        .ria-center-bottom {
          display: grid;
          grid-template-columns: 1fr 140px;
          gap: 10px;
          margin-top: 8px;
          align-items: start;
        }

        .ria-callout-box {
          border-left: 3px solid #141414;
          padding-left: 8px;
          font-size: 13px;
          font-weight: 700;
          font-style: italic;
          line-height: 1.3;
        }

        .ria-col-right {
          border-left: 1px solid #333;
          padding-left: 14px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .ria-right-header {
          border: 2px solid #181818;
          padding: 5px 8px;
          text-align: center;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          font-weight: 900;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .ria-tour-title {
          margin: 8px 0 4px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 22px;
          font-weight: 900;
          line-height: 1.02;
          text-transform: uppercase;
        }

        .ria-pill-tag {
          display: inline-block;
          border: 1.5px solid #181818;
          padding: 2px 7px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          margin-top: 4px;
        }

        .ria-bullet-list {
          margin: 8px 0 0;
          padding-left: 16px;
          font-size: 12px;
          line-height: 1.32;
        }

        .ria-bullet-list li {
          margin-bottom: 4px;
        }

        .ria-sm-footer-box {
          margin-top: 10px;
          border-top: 2px solid #181818;
          padding-top: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .ria-sm-monogram {
          font-family: Georgia, serif;
          font-size: 38px;
          font-weight: 900;
          line-height: 0.9;
        }

        .ria-placeholder {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #e6e0d3;
          color: #555;
          gap: 6px;
          font-family: Arial, Helvetica, sans-serif;
        }

        .ria-placeholder strong {
          font-size: 16px;
          letter-spacing: 2px;
        }

        .ria-placeholder small {
          font-size: 11px;
        }

        .ria-bottom-bar {
          margin-top: 10px;
          padding-top: 6px;
          border-top: 2px solid #181818;
          display: flex;
          justify-content: space-between;
          font-style: italic;
          font-size: 14px;
        }
      `}</style>

      <div className="ria-page">
        <div>
          {/* Top Masthead */}
          <header className="ria-top-bar">
            <div className="ria-box-badge">
              <span>{config.topBadges.leftTop}</span>
              <strong>{config.topBadges.leftBottom}</strong>
            </div>

            <div className="ria-breaking-text">
              <span>{config.topBadges.breakingTop}</span>
              <strong>{config.topBadges.breakingBottom}</strong>
            </div>

            <div className="ria-masthead-center">
              <h2 className="ria-masthead-name">{config.topBadges.masthead}</h2>
              <p className="ria-masthead-sub">{config.topBadges.tagline}</p>
            </div>

            <div className="ria-box-badge">
              <span>{config.topBadges.specialTop}</span>
              <strong>{config.topBadges.specialBottom}</strong>
            </div>

            <div className="ria-box-badge">
              <span>{config.topBadges.rightTop}</span>
              <strong>{config.topBadges.rightBottom}</strong>
            </div>
          </header>

          {/* Main Script Headline */}
          <div className="ria-hero-title-wrap">
            <h1 className="ria-hero-title">{displayTitle}</h1>
          </div>

          {/* Metadata Strip */}
          <div className="ria-meta-bar">
            <span>{config.metaBar.left}</span>
            <span>{config.metaBar.center}</span>
            <span>{displayDate}</span>
          </div>

          {/* Photo Slot 1 (Main Feature Photo) */}
          <div className="ria-photo1-outer">
            <div className="ria-photo1-inner">
              {photo1 ? (
                <img
                  src={photo1}
                  alt="Photobooth photo 1"
                  crossOrigin="anonymous"
                  style={{
                    aspectRatio: config.photo1Aspect,
                    objectPosition: config.photoObjectPosition,
                  }}
                />
              ) : (
                <div className="ria-placeholder" style={{ aspectRatio: config.photo1Aspect }}>
                  <span>✦</span>
                  <strong>YOUR PHOTO HERE</strong>
                  <small>PHOTO NO. 01</small>
                </div>
              )}
            </div>

            <div className="ria-caption-bar">
              <span>{config.photo1CaptionLeft}</span>
              <span>{config.photo1CaptionRight}</span>
            </div>
          </div>

          {/* Section Title Row */}
          <div className="ria-section-strip">
            <h3 className="ria-section-title">{config.sectionTitleLeft}</h3>
            <span className="ria-section-badge">{config.sectionBadgeRight}</span>
          </div>
        </div>

        {/* 3-Column Bottom Editorial Area */}
        <div className="ria-bottom-grid">
          {/* Left Column */}
          <div className="ria-col-left">
            <div>
              {config.leftColumnParagraphs.map((paragraph, idx) => (
                <p className="ria-body-copy" key={idx}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="ria-album-card">
              <div className="ria-album-artist">{config.albumBox.artist}</div>
              <div className="ria-album-script">{config.albumBox.title}</div>
              <div className="ria-album-sub">{config.albumBox.subtitle}</div>
              <div className="ria-lyric-quote">
                <div>{config.albumBox.quoteLine1}</div>
                <div>{config.albumBox.quoteLine2}</div>
                <div>{config.albumBox.quoteLine3}</div>
              </div>
            </div>
          </div>

          {/* Center Column (Photo Slot 2) */}
          <div className="ria-col-center">
            <div>
              <div className="ria-photo2-wrap">
                {photo2 ? (
                  <img
                    src={photo2}
                    alt="Photobooth photo 2"
                    crossOrigin="anonymous"
                    style={{
                      aspectRatio: config.photo2Aspect,
                      objectPosition: config.photoObjectPosition,
                    }}
                  />
                ) : (
                  <div className="ria-placeholder" style={{ aspectRatio: config.photo2Aspect }}>
                    <span>✦</span>
                    <strong>YOUR PHOTO HERE</strong>
                    <small>PHOTO NO. 02</small>
                  </div>
                )}
              </div>

              <div className="ria-photo2-caption">{config.photo2Caption}</div>
            </div>

            <div className="ria-center-bottom">
              <div>
                {config.photo2Paragraphs.map((paragraph, idx) => (
                  <p className="ria-body-copy" key={idx}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="ria-callout-box">{config.calloutQuote}</div>
            </div>
          </div>

          {/* Right Column */}
          <div className="ria-col-right">
            <div>
              <div className="ria-right-header">{config.rightColumnHeader}</div>

              <h4 className="ria-tour-title">
                {config.tourTitleLine1}
                <br />
                {config.tourTitleLine2}
              </h4>

              <span className="ria-pill-tag">{config.tourBadge}</span>
              <div>
                <span className="ria-pill-tag">{config.labelBadge}</span>
              </div>

              <ul className="ria-bullet-list">
                {config.careerBullets.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="ria-sm-footer-box">
              <div>
                <div className="ria-sm-monogram">SM</div>
                <div style={{ fontSize: 10, fontWeight: 800, fontFamily: "Arial, sans-serif" }}>SnapManner Photobooth</div>
              </div>
              <div style={{ fontSize: 10, lineHeight: 1.25, textAlign: "right" }}>
                Feeling the daily dose of joy? Make it permanent! Frame your happiness at the <strong>SNAPMANNER</strong> photobooth.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <footer className="ria-bottom-bar">
          <span>{config.bottomFooterLeft}</span>
          <span>{config.bottomFooterRight}</span>
        </footer>
      </div>
    </div>
  );
};

export default RiskItAllNewspaperTemplate;
