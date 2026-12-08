import React from "react";
import { MOMENTS_NEWSPAPER, NewspaperConfig, NewspaperSheetConfig } from "../../data/newspaper";

interface NewspaperTemplateProps {
  photos: string[];
  config?: NewspaperConfig;
  date?: string;
  masthead?: string;
  headline?: string;
  transparent?: boolean;
}

const NewspaperTemplate: React.FC<NewspaperTemplateProps> = ({ photos, config = MOMENTS_NEWSPAPER, date, masthead, headline, transparent = false }) => {
  const currentDate =
    date ??
    new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  // Menghitung urutan foto untuk setiap lembar koran
  const sheetsWithOffset = config.sheets.map((sheet, index) => {
    const startIndex = config.sheets.slice(0, index).reduce((total, item) => total + item.slots, 0);

    return {
      sheet,
      startIndex,
    };
  });

  const renderCaption = (caption: NewspaperSheetConfig["captions"][number], key: string) => {
    if (caption.variant === "banner") {
      return (
        <div className="np-banner" key={key}>
          <span>{caption.title}</span>
        </div>
      );
    }

    return (
      <div className="np-label" key={key}>
        <div className="np-label-title">{caption.title}</div>
        {caption.text && <p className="np-label-text">{caption.text}</p>}
      </div>
    );
  };

  const renderSheet = (sheet: NewspaperSheetConfig, startIndex: number, sheetIndex: number) => {
    return (
      <article
        className="np-sheet"
        key={sheetIndex}
        style={{
          left: sheet.left,
          top: sheet.top,
          transform: `rotate(${sheet.rotation}deg)`,
          zIndex: sheetIndex + 1,
        }}
      >
        {/* Red push pin */}
        <div className="np-pin">
          <div className="np-pin-head" />
          <div className="np-pin-shadow" />
        </div>

        <div className="np-paper">
          {/* Newspaper header */}
          <header className="np-header">
            <div className="np-header-top">
              <div className="np-header-box">
                <span>BREAKING</span>
                <strong>NEWS</strong>
              </div>

              <h2 className="np-masthead">✱ {masthead ?? config.masthead} ✱</h2>

              <div className="np-header-box np-special">
                <span>SPECIAL</span>
                <strong>EDITION</strong>
              </div>
            </div>

            <div className="np-edition">
              <span>{sheet.volume}</span>
              <span>{config.edition}</span>
              <span>{currentDate}</span>
            </div>

            <div className="np-headline">
              <span>{config.headlineTop}</span>
              <h1>{headline ?? config.headlineMain}</h1>
            </div>

            <div className="np-double-line" />
          </header>

          {/* Dynamic photos */}
          <div className="np-content">
            {Array.from({ length: sheet.slots }).map((_, slotIndex) => {
              const photoIndex = startIndex + slotIndex;
              const photo = photos[photoIndex];

              return (
                <React.Fragment key={slotIndex}>
                  <div className="np-photo">
                    {photo ? (
                      <img
                        src={photo}
                        alt={`Photobooth photo ${photoIndex + 1}`}
                        crossOrigin="anonymous"
                        style={{
                          aspectRatio: config.photoAspect,
                          objectPosition: config.photoObjectPosition,
                        }}
                      />
                    ) : (
                      <div
                        className="np-placeholder"
                        style={{
                          aspectRatio: config.photoAspect,
                        }}
                      >
                        <span>✦</span>
                        <p>YOUR PHOTO HERE</p>
                        <small>PHOTO NO. {photoIndex + 1}</small>
                      </div>
                    )}

                    <div className="np-photo-number">{String(photoIndex + 1).padStart(2, "0")}</div>
                  </div>

                  {/* Captions after the specified photo */}
                  {sheet.captions.filter((caption) => caption.afterSlot === slotIndex + 1).map((caption, captionIndex) => renderCaption(caption, `${slotIndex}-${captionIndex}`))}
                </React.Fragment>
              );
            })}
          </div>

          {/* Closing editorial text */}
          <div className="np-closing">
            <p>{sheet.closingText}</p>
          </div>

          {/* Newspaper footer */}
          <footer className="np-footer">
            <span>{config.footer}</span>
          </footer>
        </div>
      </article>
    );
  };

return (
  <div className={`np-preview ${transparent ? "np-preview--transparent" : ""}`}>
    <style>{`
        .np-preview {
          position: relative;
          width: 1080px;
          height: 1920px;
          overflow: hidden;
          background-color: #651923;
          background-image:
            radial-gradient(
              ellipse at 20% 20%,
              rgba(255,255,255,.07),
              transparent 50%
            ),
            radial-gradient(
              ellipse at 80% 75%,
              rgba(0,0,0,.2),
              transparent 55%
            ),
            repeating-linear-gradient(
              45deg,
              rgba(255,255,255,.012) 0px,
              rgba(255,255,255,.012) 1px,
              transparent 1px,
              transparent 4px
            );
          font-family: Georgia, "Times New Roman", serif;
          color: #171717;
        }

        .np-preview--transparent {
          background-color: transparent !important;
          background-image: none !important;
        }

        .np-sheet {
          position: absolute;
          width: 470px;
          box-sizing: border-box;
          filter: drop-shadow(12px 18px 18px rgba(0,0,0,.32));
        }

        .np-paper {
          position: relative;
          width: 100%;
          box-sizing: border-box;
          padding: 27px 25px 24px;
          background-color: #f5eddb;
          background-image:
            repeating-linear-gradient(
              0deg,
              rgba(120,90,50,.025) 0px,
              transparent 1px,
              transparent 4px
            ),
            radial-gradient(
              circle at 20% 20%,
              rgba(255,255,255,.55),
              transparent 60%
            );
          border: 1px solid #d5c8af;
        }

        .np-pin {
          position: absolute;
          width: 46px;
          height: 64px;
          top: -30px;
          right: 35px;
          z-index: 5;
          transform: rotate(28deg);
        }

        .np-pin-head {
          position: absolute;
          width: 36px;
          height: 36px;
          border-radius: 50% 50% 45% 45%;
          background: linear-gradient(
            135deg,
            #a90000,
            #710000 70%,
            #430000
          );
          box-shadow:
            inset -4px -4px 5px rgba(0,0,0,.3),
            2px 4px 5px rgba(0,0,0,.25);
        }

        .np-pin-head::after {
          content: "";
          position: absolute;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: rgba(255,255,255,.25);
          top: 6px;
          left: 7px;
        }

        .np-pin-shadow {
          position: absolute;
          width: 7px;
          height: 33px;
          background: linear-gradient(
            to bottom,
            #720000,
            #2d0000
          );
          top: 27px;
          left: 15px;
          border-radius: 0 0 4px 4px;
        }

        .np-header {
          border-bottom: 4px double #242424;
          padding-bottom: 12px;
        }

        .np-header-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 5px;
          border: 2px solid #333;
          padding: 6px;
        }

        .np-header-box {
          border: 1px solid #333;
          padding: 3px 5px;
          display: flex;
          flex-direction: column;
          text-align: center;
          font-size: 8px;
          line-height: 1.1;
          flex-shrink: 0;
        }

        .np-header-box strong {
          font-size: 10px;
        }

        .np-special {
          border: 3px double #333;
        }

        .np-masthead {
          margin: 0;
          flex: 1;
          text-align: center;
          font-size: 21px;
          font-weight: 900;
          white-space: nowrap;
          letter-spacing: -1px;
        }

        .np-edition {
          display: flex;
          justify-content: space-between;
          font-size: 8px;
          font-weight: bold;
          font-style: italic;
          padding: 8px 0;
          border-bottom: 1px solid #333;
          text-transform: uppercase;
        }

        .np-headline {
          text-align: center;
          padding: 17px 0 12px;
        }

        .np-headline span {
          font-size: 21px;
          font-style: italic;
        }

        .np-headline h1 {
          margin: 0;
          font-size: 43px;
          line-height: .95;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: -2px;
        }

        .np-double-line {
          height: 7px;
          border-top: 3px solid #222;
          border-bottom: 1px solid #222;
        }

        .np-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 17px;
        }

        .np-photo {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #d3c7b5;
          border: 1px solid #222;
        }

        .np-photo img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: cover;
        }

        .np-photo-number {
          position: absolute;
          top: 8px;
          right: 8px;
          padding: 3px 7px;
          background: rgba(245,237,219,.9);
          font-family: Arial, sans-serif;
          font-size: 10px;
          font-weight: bold;
        }

        .np-placeholder {
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: #777;
          background: #e8dfcd;
          gap: 8px;
        }

        .np-placeholder span {
          font-size: 38px;
        }

        .np-placeholder p {
          font-size: 12px;
          font-weight: bold;
          letter-spacing: 2px;
          margin: 0;
        }

        .np-placeholder small {
          font-size: 9px;
        }

        .np-banner {
          border-top: 2px solid #222;
          border-bottom: 2px solid #222;
          padding: 9px 5px;
          text-align: center;
          font-size: 13px;
          font-weight: 900;
          line-height: 1.35;
          text-transform: uppercase;
        }

        .np-label {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          border-top: 2px solid #222;
          border-bottom: 1px solid #222;
          padding: 10px 0;
        }

        .np-label-title {
          min-width: 115px;
          max-width: 115px;
          padding: 9px 6px;
          color: #f5eddb;
          background: #222;
          font-size: 14px;
          font-weight: bold;
          line-height: 1.2;
          text-transform: uppercase;
        }

        .np-label-text {
          flex: 1;
          margin: 0;
          font-size: 11px;
          line-height: 1.5;
          font-style: italic;
          text-align: justify;
        }

        .np-closing {
          margin-top: 16px;
          padding: 0 2px;
        }

        .np-closing p {
          margin: 0;
          font-size: 12px;
          line-height: 1.55;
          text-align: justify;
          font-style: italic;
        }

        .np-footer {
          margin-top: 16px;
          padding: 8px 5px;
          background: #222;
          color: #f5eddb;
          text-align: center;
          font-size: 9px;
          font-weight: bold;
          letter-spacing: .5px;
          text-transform: uppercase;
        }
      `}</style>

    {sheetsWithOffset.map(({ sheet, startIndex }, index) => renderSheet(sheet, startIndex, index))}
  </div>
);
};

export default NewspaperTemplate;
