import React from "react";
import { MOVIE_LOVE_TICKET, MovieLoveTicketConfig } from "../../data/movie-love-ticket";

interface MovieLoveTicketTemplateProps {
  photos: string[];
  config?: MovieLoveTicketConfig;
  date?: string;
  brandMain?: string;
  brandSub?: string;
  transparent?: boolean;
}

const MovieLoveTicketTemplate: React.FC<MovieLoveTicketTemplateProps> = ({ photos, config = MOVIE_LOVE_TICKET, date, brandMain, brandSub, transparent = false }) => {
  const displayDate = date ?? config.dateText;
  const displayBrandMain = brandMain ?? config.brandMain;
  const displayBrandSub = brandSub ?? config.brandSub;

  return (
    <div className={`mlt-preview ${transparent ? "mlt-preview--transparent" : ""}`}>
      <style>{`
        .mlt-preview {
          position: relative;
          width: 1080px;
          height: 1920px;
          overflow: hidden;
          background-color: #2b538a;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 56px;
          font-family: Georgia, "Times New Roman", serif;
        }

        .mlt-preview--transparent {
          background-color: transparent !important;
          padding: 16px 36px;
        }

        /* Wrapper tiket utama agar bentuknya menyatu tanpa kotak background luar */
        .mlt-ticket-shell {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 18px 36px rgba(0, 0, 0, 0.35));
        }

        .mlt-preview--transparent .mlt-ticket-shell {
          filter: none;
        }

        /* Tepi tiket bergerigi (scalloped border) di kiri dan kanan */
        .mlt-scallop-left,
        .mlt-scallop-right {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 28px;
          z-index: 4;
          background-image: radial-gradient(
            circle at 50% 50%,
            transparent 0px,
            transparent 11px,
            #fbf5e8 11.5px,
            #fbf5e8 100%
          );
          background-size: 28px 34px;
          background-repeat: repeat-y;
        }

        .mlt-scallop-left {
          left: 0;
        }

        .mlt-scallop-right {
          right: 0;
        }

        .mlt-ticket-body {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 0;
          margin: 0 22px;
          background-color: #fbf5e8;
          background-image: radial-gradient(
            circle at 50% 10%,
            rgba(255, 255, 255, 0.55),
            transparent 65%
          );
          box-sizing: border-box;
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          z-index: 2;
        }

        /* Garis bingkai ganda merah bata di dalam tiket */
        .mlt-inner-border {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 0;
          border: 3px solid #7d231d;
          box-sizing: border-box;
          padding: 14px 18px 14px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }

        .mlt-inner-border::before {
          content: "";
          position: absolute;
          inset: 5px;
          border: 1.5px solid #7d231d;
          pointer-events: none;
        }

        /* Header Movie Love */
        .mlt-header {
          text-align: center;
          flex-shrink: 0;
          position: relative;
          z-index: 2;
        }

        .mlt-script-title {
          margin: 0;
          font-family: "Brush Script MT", "Segoe Script", "Snell Roundhand", cursive;
          font-size: 82px;
          font-weight: 400;
          line-height: 0.9;
          color: #7d231d;
          letter-spacing: 1px;
        }

        .mlt-stars {
          margin-top: 4px;
          font-size: 20px;
          letter-spacing: 8px;
          color: #2b538a;
          line-height: 1;
        }

        /* Tabel Info Tiket (Tanggal/Jam | ROW | SGM) */
        .mlt-meta-table {
          margin-top: 10px;
          border-top: 2.5px solid #7d231d;
          border-bottom: 2.5px solid #7d231d;
          display: grid;
          grid-template-columns: 1.35fr 0.85fr 0.85fr;
          position: relative;
          z-index: 2;
        }

        .mlt-meta-cell {
          padding: 6px 8px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-right: 2.5px solid #7d231d;
        }

        .mlt-meta-cell:last-child {
          border-right: none;
        }

        .mlt-meta-date {
          font-size: 19px;
          font-weight: 700;
          color: #7d231d;
          line-height: 1.15;
          border-bottom: 1.5px solid #7d231d;
          width: 100%;
          padding-bottom: 4px;
        }

        .mlt-meta-time {
          font-size: 26px;
          font-weight: 900;
          color: #7d231d;
          line-height: 1.15;
          padding-top: 4px;
        }

        .mlt-meta-label {
          font-size: 20px;
          font-weight: 700;
          color: #7d231d;
          line-height: 1.1;
          letter-spacing: 1px;
        }

        .mlt-meta-value {
          font-size: 42px;
          font-weight: 900;
          color: #7d231d;
          line-height: 1;
          margin-top: 2px;
        }

        /* 4 Slot Foto Vertikal */
        .mlt-photos-stack {
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 10px;
          margin-top: 12px;
          position: relative;
          z-index: 2;
        }

        .mlt-photo-box {
          width: 100%;
          flex: 1;
          min-height: 0;
          border: 2.5px solid #7d231d;
          background: #e9dec8;
          overflow: hidden;
          position: relative;
          box-sizing: border-box;
        }

        .mlt-photo-box img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .mlt-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          color: #7d231d;
          background: #f2e8d5;
          font-family: Arial, Helvetica, sans-serif;
        }

        .mlt-placeholder strong {
          font-size: 16px;
          letter-spacing: 2px;
        }

        .mlt-placeholder small {
          font-size: 11px;
          opacity: 0.75;
        }

        /* Footer Tiket */
        .mlt-footer {
          margin-top: 10px;
          flex-shrink: 0;
          text-align: center;
          position: relative;
          z-index: 2;
        }

        .mlt-ribbon {
          border-top: 2px solid #7d231d;
          border-bottom: 2px solid #7d231d;
          padding: 5px 8px;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 1.4px;
          color: #7d231d;
          text-transform: uppercase;
        }

        .mlt-brand-wrap {
          margin-top: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          line-height: 0.92;
        }

        .mlt-brand-main {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 52px;
          font-weight: 900;
          letter-spacing: -1.5px;
          text-transform: uppercase;
          color: #7d231d;
          line-height: 1;
        }

        .mlt-brand-sub {
          margin-top: 4px;
          font-family: "Brush Script MT", "Segoe Script", cursive;
          font-size: 32px;
          color: #7d231d;
          margin-left: 72px;
        }
      `}</style>

      <div className="mlt-ticket-shell">
        <div className="mlt-scallop-left" />
        <div className="mlt-scallop-right" />

        <div className="mlt-ticket-body">
          <div className="mlt-inner-border">
            {/* Header */}
            <header className="mlt-header">
              <h1 className="mlt-script-title">{config.scriptTitle}</h1>
              <div className="mlt-stars">{"★".repeat(config.starsCount)}</div>

              <div className="mlt-meta-table">
                <div className="mlt-meta-cell">
                  <div className="mlt-meta-date">{displayDate}</div>
                  <div className="mlt-meta-time">{config.timeText}</div>
                </div>

                <div className="mlt-meta-cell">
                  <div className="mlt-meta-label">{config.rowLabel}</div>
                  <div className="mlt-meta-value">{config.rowValue}</div>
                </div>

                <div className="mlt-meta-cell">
                  <div className="mlt-meta-label">{config.seatLabel}</div>
                  <div className="mlt-meta-value">{config.seatValue}</div>
                </div>
              </div>
            </header>

            {/* 4 Slot Foto */}
            <div className="mlt-photos-stack">
              {Array.from({ length: config.photoCount }).map((_, idx) => {
                const photo = photos[idx];
                return (
                  <div className="mlt-photo-box" key={idx}>
                    {photo ? (
                      <img
                        src={photo}
                        alt={`Photobooth photo ${idx + 1}`}
                        crossOrigin="anonymous"
                        style={{
                          objectPosition: config.photoObjectPosition,
                        }}
                      />
                    ) : (
                      <div className="mlt-placeholder">
                        <span>✦</span>
                        <strong>YOUR PHOTO HERE</strong>
                        <small>PHOTO NO. 0{idx + 1}</small>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <footer className="mlt-footer">
              <div className="mlt-ribbon">{config.ribbonText}</div>
              <div className="mlt-brand-wrap">
                <div className="mlt-brand-main">{displayBrandMain}</div>
                <div className="mlt-brand-sub">{displayBrandSub}</div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieLoveTicketTemplate;
