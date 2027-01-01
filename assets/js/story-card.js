(function () {
  "use strict";

  function drawRoundRect(ctx, x, y, w, h, r, fill, stroke, strokeColor, strokeWidth) {
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = strokeColor || "#334155";
      ctx.lineWidth = strokeWidth || 1;
      ctx.stroke();
    }
  }

  function loadAvatar(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      const timer = setTimeout(() => resolve(null), 2000);
      img.onload = () => {
        clearTimeout(timer);
        resolve(img);
      };
      img.onerror = () => {
        clearTimeout(timer);
        resolve(null);
      };
      img.src = url;
    });
  }

  function renderWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines, font, color) {
    ctx.font = font;
    ctx.fillStyle = color;
    const rawWords = (text || "").split(" ");
    const words = [];

    for (const w of rawWords) {
      if (ctx.measureText(w).width > maxWidth) {
        let chunk = "";
        for (const ch of w) {
          if (ctx.measureText(chunk + ch + "-").width > maxWidth) {
            words.push(chunk + "-");
            chunk = ch;
          } else {
            chunk += ch;
          }
        }
        if (chunk) words.push(chunk);
      } else {
        words.push(w);
      }
    }

    let lines = [];
    let currentLine = "";
    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      let lastLine = lines[lines.length - 1];
      while (ctx.measureText(`${lastLine}...`).width > maxWidth && lastLine.length > 0) {
        lastLine = lastLine.slice(0, -1);
      }
      lines[lines.length - 1] = `${lastLine}...`;
    }

    lines.forEach((line, i) => {
      ctx.fillText(line, x, y + i * lineHeight);
    });

    return y + lines.length * lineHeight;
  }

  window.generateBlogStoryCard = async function generateBlogStoryCard(postData) {
    const canvas = document.createElement("canvas");
    const W = 1080;
    const H = 1920;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Background & ambient radial glows
    ctx.fillStyle = "#0B0F19";
    ctx.fillRect(0, 0, W, H);

    const gradTop = ctx.createRadialGradient(880, 260, 50, 880, 260, 550);
    gradTop.addColorStop(0, "rgba(56, 189, 248, 0.18)");
    gradTop.addColorStop(1, "rgba(11, 15, 25, 0)");
    ctx.fillStyle = gradTop;
    ctx.fillRect(0, 0, W, H);

    const gradBottom = ctx.createRadialGradient(200, 1450, 50, 200, 1450, 600);
    gradBottom.addColorStop(0, "rgba(129, 140, 248, 0.14)");
    gradBottom.addColorStop(1, "rgba(11, 15, 25, 0)");
    ctx.fillStyle = gradBottom;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "rgba(255, 255, 255, 0.035)";
    for (let gx = 60; gx < W - 60; gx += 48) {
      for (let gy = 80; gy < H - 80; gy += 48) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Author Header
    const headerY = 175;
    const avatarX = 85;
    const avatarRadius = 42;
    const avatarImg = await loadAvatar(postData.avatarUrl);

    ctx.save();
    ctx.beginPath();
    ctx.arc(avatarX + avatarRadius, headerY + avatarRadius, avatarRadius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    if (avatarImg) {
      ctx.drawImage(avatarImg, avatarX, headerY, avatarRadius * 2, avatarRadius * 2);
    } else {
      const gradAvatar = ctx.createLinearGradient(avatarX, headerY, avatarX + 84, headerY + 84);
      gradAvatar.addColorStop(0, "#2563EB");
      gradAvatar.addColorStop(1, "#7C3AED");
      ctx.fillStyle = gradAvatar;
      ctx.fillRect(avatarX, headerY, avatarRadius * 2, avatarRadius * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 34px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("AZ", avatarX + avatarRadius, headerY + avatarRadius);
    }
    ctx.restore();

    ctx.beginPath();
    ctx.arc(avatarX + avatarRadius, headerY + avatarRadius, avatarRadius + 2, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.6)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#F8FAFC";
    ctx.font = "bold 38px 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText(postData.authorName, 195, headerY + 40);

    ctx.fillStyle = "#22C55E";
    ctx.beginPath();
    ctx.arc(200, headerY + 70, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#94A3B8";
    ctx.font = "500 24px 'Geist Mono', monospace, sans-serif";
    ctx.fillText(postData.authorRole, 218, headerY + 78);

    // Terminal Card Window
    const cardX = 80;
    const cardY = 295;
    const cardW = 920;
    const cardH = 1240;
    const cardR = 24;

    drawRoundRect(ctx, cardX, cardY + 6, cardW, cardH, cardR, "rgba(0, 0, 0, 0.4)", false);
    drawRoundRect(ctx, cardX, cardY, cardW, cardH, cardR, "#0F172A", true, "rgba(51, 65, 85, 0.8)", 2);

    const tbH = 76;
    ctx.save();
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(cardX, cardY, cardW, tbH, [cardR, cardR, 0, 0]);
    } else {
      ctx.rect(cardX, cardY, cardW, tbH);
    }
    ctx.fillStyle = "#1E293B";
    ctx.fill();
    ctx.strokeStyle = "rgba(51, 65, 85, 0.8)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    const btnY = cardY + 38;
    const btnRadius = 10;
    ctx.fillStyle = "#EF4444";
    ctx.beginPath(); ctx.arc(cardX + 45, btnY, btnRadius, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F59E0B";
    ctx.beginPath(); ctx.arc(cardX + 75, btnY, btnRadius, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#10B981";
    ctx.beginPath(); ctx.arc(cardX + 105, btnY, btnRadius, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#64748B";
    ctx.font = "600 22px 'Geist Mono', monospace, sans-serif";
    const termPath = `aziz@sre:~/blog/${postData.slug ? postData.slug.substring(0, 24) : "post"}.md`;
    ctx.fillText(termPath, cardX + 140, btnY + 7);

    const contentX = cardX + 50;
    const maxContentW = cardW - 100;
    let currentY = cardY + tbH + 55;

    const allBadges = [...(postData.categories || []), ...(postData.tags || [])].slice(0, 3);
    if (allBadges.length > 0) {
      let badgeX = contentX;
      allBadges.forEach((badge) => {
        ctx.font = "bold 20px 'Geist Mono', monospace, sans-serif";
        const bW = ctx.measureText(badge.toUpperCase()).width + 28;
        const bH = 36;
        drawRoundRect(ctx, badgeX, currentY - 26, bW, bH, 8, "rgba(30, 41, 59, 0.9)", true, "rgba(56, 189, 248, 0.5)", 1.5);
        ctx.fillStyle = "#38BDF8";
        ctx.fillText(badge.toUpperCase(), badgeX + 14, currentY - 2);
        badgeX += bW + 14;
      });
      currentY += 45;
    }

    currentY += 15;
    const titleFont = "bold 48px 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    currentY = renderWrappedText(ctx, postData.title, contentX, currentY, maxContentW, 64, 4, titleFont, "#FFFFFF");

    currentY += 20;
    ctx.fillStyle = "#38BDF8";
    ctx.font = "600 24px 'Geist Mono', monospace, sans-serif";
    const metaStr = `📅 ${postData.date}${postData.readingTime ? "   •   " + postData.readingTime : ""}`;
    ctx.fillText(metaStr, contentX, currentY);
    currentY += 43;

    ctx.save();
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = "rgba(51, 65, 85, 0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(contentX, currentY);
    ctx.lineTo(contentX + maxContentW, currentY);
    ctx.stroke();
    ctx.restore();
    currentY += 40;

    if (postData.desc) {
      const descFont = "400 32px 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
      renderWrappedText(ctx, postData.desc, contentX, currentY, maxContentW, 48, 5, descFont, "#CBD5E1");
    }

    const promptBoxY = cardY + cardH - 120;
    drawRoundRect(ctx, contentX, promptBoxY, maxContentW, 72, 12, "#0B0F19", true, "rgba(51, 65, 85, 0.7)", 1.5);
    ctx.fillStyle = "#10B981";
    ctx.font = "bold 24px 'Geist Mono', monospace, sans-serif";
    ctx.fillText("$", contentX + 24, promptBoxY + 44);
    ctx.fillStyle = "#E2E8F0";
    ctx.font = "500 22px 'Geist Mono', monospace, sans-serif";
    ctx.fillText(`curl -sSL ${postData.siteHost || "https://abdul-zailani.github.io"}`, contentX + 54, promptBoxY + 44);

    const footerY = 1605;
    ctx.textAlign = "center";
    ctx.fillStyle = "#818CF8";
    ctx.font = "bold 34px 'Geist Mono', monospace, sans-serif";
    ctx.fillText(`🔗 ${postData.siteLabel || "abdul-zailani.github.io"}`, W / 2, footerY);

    ctx.fillStyle = "#94A3B8";
    ctx.font = "500 26px 'Geist', -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("Ketuk link di bio atau kunjungi situs untuk membaca lengkap", W / 2, footerY + 44);

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), "image/png");
    });
  };
})();
