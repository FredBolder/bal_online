
export function drawDivingGoggles(ctx, cx, cy, r) {
    ctx.save();

    ctx.translate(cx, cy);
    ctx.scale(r, r);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const frameColor = '#26343B';
    const frameDark = '#17262D';

    const maskScale = 1.3;

    ctx.save();
    ctx.scale(maskScale, maskScale);

    // --------------------------------------------------
    // Horizontal head strap, clipped to the ball
    // --------------------------------------------------

    ctx.save();

    ctx.beginPath();
    ctx.arc(0, 0, 1 / maskScale, 0, Math.PI * 2);
    ctx.clip();

    const strapPath = new Path2D();

    // Left and right sections
    strapPath.moveTo(-0.50, -0.16);
    strapPath.lineTo(-0.95, -0.16);

    strapPath.moveTo(0.50, -0.16);
    strapPath.lineTo(0.95, -0.16);

    // Dark rubber strap
    ctx.strokeStyle = frameDark;
    ctx.lineWidth = 0.085;
    ctx.lineCap = 'butt';
    ctx.stroke(strapPath);

    // Lighter center
    ctx.strokeStyle = 'rgba(185,201,207,0.55)';
    ctx.lineWidth = 0.027;
    ctx.stroke(strapPath);

    ctx.restore();

    ctx.lineCap = 'round';

    // --------------------------------------------------
    // Complete mask frame
    // --------------------------------------------------

    const maskPath = new Path2D();

    maskPath.moveTo(-0.53, -0.29);

    // Upper left rounded corner
    maskPath.bezierCurveTo(
        -0.52, -0.40,
        -0.42, -0.46,
        -0.29, -0.46
    );

    // Straight upper edge
    maskPath.lineTo(0.29, -0.46);

    // Upper right rounded corner
    maskPath.bezierCurveTo(
        0.42, -0.46,
        0.52, -0.40,
        0.53, -0.29
    );

    maskPath.bezierCurveTo(
        0.57, -0.18,
        0.55, -0.03,
        0.47, 0.075
    );

    maskPath.bezierCurveTo(
        0.40, 0.15,
        0.28, 0.16,
        0.17, 0.12
    );

    // Nose section
    maskPath.bezierCurveTo(
        0.12, 0.10,
        0.11, 0.17,
        0.075, 0.19
    );

    maskPath.quadraticCurveTo(
        0, 0.24,
        -0.075, 0.19
    );

    maskPath.bezierCurveTo(
        -0.11, 0.17,
        -0.12, 0.10,
        -0.17, 0.12
    );

    maskPath.bezierCurveTo(
        -0.28, 0.16,
        -0.40, 0.15,
        -0.47, 0.075
    );

    maskPath.bezierCurveTo(
        -0.55, -0.03,
        -0.57, -0.18,
        -0.53, -0.29
    );

    maskPath.closePath();

    // --------------------------------------------------
    // One continuous panoramic glass
    // --------------------------------------------------

    const lensPath = new Path2D();

    lensPath.moveTo(-0.455, -0.27);

    // Upper left rounded corner
    lensPath.bezierCurveTo(
        -0.455, -0.365,
        -0.37, -0.405,
        -0.265, -0.405
    );

    // Straight upper edge
    lensPath.lineTo(0.265, -0.405);

    // Upper right rounded corner
    lensPath.bezierCurveTo(
        0.37, -0.405,
        0.455, -0.365,
        0.455, -0.27
    );

    lensPath.bezierCurveTo(
        0.48, -0.17,
        0.455, -0.065,
        0.385, 0.005
    );

    lensPath.bezierCurveTo(
        0.31, 0.065,
        0.20, 0.065,
        0.11, 0.045
    );

    lensPath.bezierCurveTo(
        0.065, 0.035,
        0.03, 0.035,
        0, 0.035
    );

    lensPath.bezierCurveTo(
        -0.03, 0.035,
        -0.065, 0.035,
        -0.11, 0.045
    );

    lensPath.bezierCurveTo(
        -0.20, 0.065,
        -0.31, 0.065,
        -0.385, 0.005
    );

    lensPath.bezierCurveTo(
        -0.455, -0.065,
        -0.48, -0.17,
        -0.455, -0.27
    );

    lensPath.closePath();

    // --------------------------------------------------
    // Rubber frame surrounding the glass
    // --------------------------------------------------

    const framePath = new Path2D();
    framePath.addPath(maskPath);
    framePath.addPath(lensPath);

    ctx.fillStyle = frameColor;
    ctx.fill(framePath, 'evenodd');

    // --------------------------------------------------
    // Transparent panoramic glass
    // --------------------------------------------------

    ctx.fillStyle = 'rgba(155,215,235,0.17)';
    ctx.fill(lensPath);

    // --------------------------------------------------
    // Outer mask contour
    // --------------------------------------------------

    ctx.strokeStyle = frameDark;
    ctx.lineWidth = 0.025;
    ctx.stroke(maskPath);

    // Inner glass contour
    ctx.strokeStyle = frameDark;
    ctx.lineWidth = 0.022;
    ctx.stroke(lensPath);

    ctx.strokeStyle = 'rgba(205,235,245,0.55)';
    ctx.lineWidth = 0.009;
    ctx.stroke(lensPath);

    // --------------------------------------------------
    // Nose pocket
    // --------------------------------------------------

    const nosePath = new Path2D();

    // Start high between the eyes
    nosePath.moveTo(-0.065, -0.15);

    nosePath.bezierCurveTo(
        -0.055, -0.19,
        -0.065, -0.08,
        -0.105, 0.085
    );

    // Rounded bottom
    nosePath.bezierCurveTo(
        -0.13, 0.15,
        -0.075, 0.195,
        0, 0.20
    );

    nosePath.bezierCurveTo(
        0.075, 0.195,
        0.13, 0.15,
        0.105, 0.085
    );

    nosePath.bezierCurveTo(
        0.065, -0.08,
        0.055, -0.19,
        0.065, -0.15
    );

    nosePath.quadraticCurveTo(0, -0.30, -0.065, -0.15);

    ctx.fillStyle = frameColor;
    ctx.fill(nosePath);

    ctx.strokeStyle = frameDark;
    ctx.lineWidth = 0.022;
    ctx.stroke(nosePath);

    // Nose pocket highlight
    ctx.beginPath();
    ctx.moveTo(-0.045, -0.12);
    ctx.bezierCurveTo(
        -0.045, -0.12,
        -0.055, 0.06,
        -0.075, 0.11
    );

    ctx.strokeStyle = 'rgba(220,245,250,0.35)';
    ctx.lineWidth = 0.009;
    ctx.stroke();

    ctx.restore(); // Mask scaling

    ctx.restore();
}

function drawEyes(ctx, cx, cy, r, outlineColor) {
    const eyeScale = 1.3;
    const eyeY = -0.22;
    const eyeOffsetX = 0.32;

    for (const side of [-1, 1]) {
        const ex = cx + side * r * eyeOffsetX;
        const ey = cy + r * eyeY;

        ctx.save();
        ctx.translate(ex, ey);
        ctx.scale(eyeScale, eyeScale);

        // Round eyeball
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.145, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFDF5';
        ctx.fill();

        // Pupil
        ctx.beginPath();
        ctx.arc(
            -side * r * 0.018,
            r * 0.012,
            r * 0.065,
            0, Math.PI * 2
        );
        ctx.fillStyle = '#171717';
        ctx.fill();

        // Eye outline
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.145, 0, Math.PI * 2);
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = r * 0.03;
        ctx.stroke();

        ctx.restore();
    }
}

function drawAngryFace(ctx, cx, cy, r, outlineColor) {
    // Face dimensions
    const EYE_Y = -0.20;
    const EYE_OFFSET_X = 0.34;
    const EYE_SCALE = 1.30;

    const MOUTH_WIDTH = 0.48;
    const MOUTH_SCALE = 1.20;
    const MOUTH_CENTER_Y = 0.365;

    // Tooth scaling relative to the original mouth width
    const toothScale = MOUTH_WIDTH / 0.43;

    // Colors
    const pupilColor = '#171717';
    const toothColor = '#E8D6B2';
    const toothOutline = '#59402E';
    const mouthColor = '#251313';

    // ==================================================
    // Eyes and eyebrows
    // ==================================================

    for (const side of [-1, 1]) {
        const ex = cx + side * r * EYE_OFFSET_X;
        const ey = cy + r * EYE_Y;

        ctx.save();
        ctx.translate(ex, ey);
        ctx.scale(side * EYE_SCALE, EYE_SCALE);

        // Angry eyebrow
        const browPath = new Path2D();

        browPath.moveTo(-r * 0.18, -r * 0.095);
        browPath.quadraticCurveTo(
            -r * 0.01, -r * 0.17,
            r * 0.18, -r * 0.225
        );
        browPath.lineTo(r * 0.155, -r * 0.145);
        browPath.quadraticCurveTo(
            -r * 0.01, -r * 0.085,
            -r * 0.18, -r * 0.025
        );
        browPath.closePath();

        ctx.fillStyle = outlineColor;
        ctx.fill(browPath);

        // Angry almond-shaped eye
        const eyePath = new Path2D();

        eyePath.moveTo(-r * 0.18, r * 0.018);
        eyePath.quadraticCurveTo(
            -r * 0.055, -r * 0.105,
            r * 0.16, -r * 0.075
        );
        eyePath.quadraticCurveTo(
            r * 0.13, r * 0.065,
            -r * 0.015, r * 0.095
        );
        eyePath.quadraticCurveTo(
            -r * 0.14, r * 0.085,
            -r * 0.18, r * 0.018
        );
        eyePath.closePath();

        // Eye white
        ctx.fillStyle = '#FFF3DC';
        ctx.fill(eyePath);

        // Pupil.
        ctx.save();
        ctx.clip(eyePath);

        ctx.beginPath();
        ctx.ellipse(
            -r * 0.045, r * 0.015,
            r * 0.052, r * 0.064,
            0, 0, Math.PI * 2
        );
        ctx.fillStyle = pupilColor;
        ctx.fill();

        ctx.restore();

        // Eye outline.
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = r * 0.025;
        ctx.stroke(eyePath);

        ctx.restore();
    }

    // ==================================================
    // Mouth and teeth
    // ==================================================

    // Scale complete mouth around its center
    const mouthCenterY = cy + r * MOUTH_CENTER_Y;

    ctx.save();
    ctx.translate(cx, mouthCenterY);
    ctx.scale(MOUTH_SCALE, MOUTH_SCALE);
    ctx.translate(-cx, -mouthCenterY);

    const mouthWidth = r * MOUTH_WIDTH;

    const MOUTH_TOP = 0.17;
    const MOUTH_CONTROL_Y = 0.055;
    const MOUTH_BOTTOM = 0.56;

    // Mouth opening
    const mouthPath = new Path2D();

    mouthPath.moveTo(
        cx - mouthWidth,
        cy + r * MOUTH_TOP
    );

    mouthPath.quadraticCurveTo(
        cx,
        cy + r * MOUTH_CONTROL_Y,
        cx + mouthWidth,
        cy + r * MOUTH_TOP
    );

    mouthPath.bezierCurveTo(
        cx + mouthWidth * 1.08,
        cy + r * 0.30,
        cx + mouthWidth * 0.90,
        cy + r * 0.48,
        cx,
        cy + r * MOUTH_BOTTOM
    );

    mouthPath.bezierCurveTo(
        cx - mouthWidth * 0.90,
        cy + r * 0.48,
        cx - mouthWidth * 1.08,
        cy + r * 0.30,
        cx - mouthWidth,
        cy + r * MOUTH_TOP
    );

    mouthPath.closePath();

    ctx.fillStyle = mouthColor;
    ctx.fill(mouthPath);

    // Clip all teeth to the mouth
    ctx.save();
    ctx.clip(mouthPath);

    // --------------------------------------------------
    // Upper teeth
    // --------------------------------------------------

    // Calculate upper lip position for a given relative X
    function upperToothY(x) {
        const t = (x + 1) / 2;
        const inv = 1 - t;

        return inv * inv * MOUTH_TOP +
            2 * inv * t * MOUTH_CONTROL_Y +
            t * t * MOUTH_TOP;
    }

    function drawUpperTooth(x, length, fang) {
        const halfWidth = 0.105;
        const left = x - halfWidth;
        const right = x + halfWidth;

        const yLeft = upperToothY(left);
        const yRight = upperToothY(right);
        const yMiddle = upperToothY(x);

        const tipY = yMiddle + length * toothScale;

        const path = new Path2D();

        path.moveTo(
            cx + r * MOUTH_WIDTH * left,
            cy + r * yLeft
        );

        path.quadraticCurveTo(
            cx + r * MOUTH_WIDTH * x,
            cy + r * (yMiddle - 0.006 * toothScale),
            cx + r * MOUTH_WIDTH * right,
            cy + r * yRight
        );

        if (fang) {
            path.lineTo(
                cx + r * MOUTH_WIDTH * (x + halfWidth * 0.50),
                cy + r * (tipY - 0.025 * toothScale)
            );

            path.quadraticCurveTo(
                cx + r * MOUTH_WIDTH * (x + halfWidth * 0.30),
                cy + r * tipY,
                cx + r * MOUTH_WIDTH * x,
                cy + r * (tipY + 0.015 * toothScale)
            );

            path.quadraticCurveTo(
                cx + r * MOUTH_WIDTH * (x - halfWidth * 0.30),
                cy + r * tipY,
                cx + r * MOUTH_WIDTH * (x - halfWidth * 0.50),
                cy + r * (tipY - 0.025 * toothScale)
            );
        }
        else {
            path.lineTo(
                cx + r * MOUTH_WIDTH * (x + halfWidth * 0.88),
                cy + r * (tipY - 0.015 * toothScale)
            );

            path.quadraticCurveTo(
                cx + r * MOUTH_WIDTH * (x + halfWidth * 0.82),
                cy + r * tipY,
                cx + r * MOUTH_WIDTH * x,
                cy + r * tipY
            );

            path.quadraticCurveTo(
                cx + r * MOUTH_WIDTH * (x - halfWidth * 0.82),
                cy + r * tipY,
                cx + r * MOUTH_WIDTH * (x - halfWidth * 0.88),
                cy + r * (tipY - 0.015 * toothScale)
            );
        }

        path.closePath();

        ctx.fillStyle = toothColor;
        ctx.fill(path);

        ctx.strokeStyle = toothOutline;
        ctx.lineWidth = r * 0.006 * toothScale;
        ctx.stroke(path);
    }

    // Upper tooth positions are relative to MOUTH_WIDTH
    const upperTeeth = [
        { x: -0.70, length: 0.20, fang: true },
        { x: -0.42, length: 0.13, fang: false },
        { x: -0.14, length: 0.12, fang: false },
        { x: 0.14, length: 0.12, fang: false },
        { x: 0.42, length: 0.13, fang: false },
        { x: 0.70, length: 0.20, fang: true }
    ];

    for (const tooth of upperTeeth) {
        drawUpperTooth(
            tooth.x,
            tooth.length,
            tooth.fang
        );
    }

    // --------------------------------------------------
    // Lower teeth
    // --------------------------------------------------

    function lowerToothY(x) {
        return MOUTH_BOTTOM -
            0.10 * (x / 0.90) ** 2;
    }

    function drawLowerTooth(x) {
        const halfWidth = 0.095;

        const left = x - halfWidth;
        const right = x + halfWidth;

        const yLeft = lowerToothY(left);
        const yRight = lowerToothY(right);
        const yMiddle = lowerToothY(x);

        const tipY = yMiddle - 0.105 * toothScale;

        const path = new Path2D();

        path.moveTo(
            cx + r * MOUTH_WIDTH * left,
            cy + r * yLeft
        );

        path.quadraticCurveTo(
            cx + r * MOUTH_WIDTH * x,
            cy + r * (yMiddle + 0.005 * toothScale),
            cx + r * MOUTH_WIDTH * right,
            cy + r * yRight
        );

        path.lineTo(
            cx + r * MOUTH_WIDTH * (x + halfWidth * 0.15),
            cy + r * (tipY + 0.015 * toothScale)
        );

        path.quadraticCurveTo(
            cx + r * MOUTH_WIDTH * x,
            cy + r * tipY,
            cx + r * MOUTH_WIDTH * (x - halfWidth * 0.15),
            cy + r * (tipY + 0.015 * toothScale)
        );

        path.closePath();

        ctx.fillStyle = toothColor;
        ctx.fill(path);

        ctx.strokeStyle = toothOutline;
        ctx.lineWidth = r * 0.006 * toothScale;
        ctx.stroke(path);
    }

    const lowerTeeth = [-0.36, 0, 0.36];

    for (const x of lowerTeeth) {
        drawLowerTooth(x);
    }

    ctx.restore(); // Clip.

    // Mouth outline
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = r * 0.035;
    ctx.stroke(mouthPath);

    ctx.restore(); // Mouth scaling
}

function drawPlayerFace(ctx, cx, cy, r, outlineColor, sad) {
    drawEyes(ctx, cx, cy, r, outlineColor);

    const mouthScale = 1.15;
    const mouthWidth = r * 0.4;

    const mouthCenterY = cy + r * 0.38;

    ctx.save();
    ctx.translate(cx, mouthCenterY);
    ctx.scale(mouthScale, mouthScale);
    ctx.translate(-cx, -mouthCenterY);

    // Mouth curves
    const upperY = sad ? 0.34 : 0.27;
    const upperControlY = sad ? 0.12 : 0.39;

    const lowerY = sad ? 0.42 : 0.35;
    const lowerControlY = sad ? 0.30 : 0.56;

    const mouthPath = new Path2D();

    // Upper curve
    mouthPath.moveTo(
        cx - mouthWidth, cy + r * upperY
    );
    mouthPath.quadraticCurveTo(
        cx, cy + r * upperControlY,
        cx + mouthWidth, cy + r * upperY
    );

    // Lower curve
    mouthPath.lineTo(
        cx + mouthWidth, cy + r * lowerY
    );
    mouthPath.quadraticCurveTo(
        cx, cy + r * lowerControlY,
        cx - mouthWidth, cy + r * lowerY
    );

    mouthPath.closePath();

    // Teeth
    ctx.fillStyle = '#E8E0D2';
    ctx.fill(mouthPath);

    // Outline
    ctx.strokeStyle = '#171717';
    ctx.lineWidth = r * 0.04;
    ctx.lineJoin = 'round';
    ctx.stroke(mouthPath);

    ctx.restore();
}

export function drawBigBall(ctx, xmin, ymin, xmax, ymax, color, face) {
    const diameter = Math.min(xmax - xmin, ymax - ymin);
    if (diameter <= 0) return;

    const cx = (xmin + xmax) / 2;
    const cy = (ymin + ymax) / 2;

    const outlineWidth = diameter * 0.018;
    const r = diameter / 2 - outlineWidth / 2;
    if (r <= 0) return;

    const outline = 'rgba(0,0,0,0.65)';

    ctx.save();
    ctx.lineJoin = 'round';

    // ==================================================
    // Ball
    // ==================================================

    const ballPath = new Path2D();
    ballPath.arc(cx, cy, r, 0, Math.PI * 2);

    ctx.fillStyle = color;
    ctx.fill(ballPath);

    // Spherical gradient

    const lightX = cx - r * 0.34;
    const lightY = cy - r * 0.38;

    const gradient = ctx.createRadialGradient(
        lightX, lightY, r * 0.02,
        lightX, lightY, r * 1.55
    );

    if (face === "none") {
        gradient.addColorStop(0, 'rgba(255,255,255,0.35)');
        gradient.addColorStop(0.18, 'rgba(255,255,255,0.27)');
        gradient.addColorStop(0.36, 'rgba(255,255,255,0.14)');
        gradient.addColorStop(0.50, 'rgba(255,255,255,0.02)');
        gradient.addColorStop(0.58, 'rgba(0,0,0,0.015)');
        gradient.addColorStop(0.72, 'rgba(0,0,0,0.08)');
        gradient.addColorStop(0.86, 'rgba(0,0,0,0.22)');
        gradient.addColorStop(1, 'rgba(0,0,0,0.40)');
    } else {
        gradient.addColorStop(0, 'rgba(255,255,255,0.24)');
        gradient.addColorStop(0.18, 'rgba(255,255,255,0.18)');
        gradient.addColorStop(0.36, 'rgba(255,255,255,0.075)');
        gradient.addColorStop(0.48, 'rgba(255,255,255,0)');
        gradient.addColorStop(0.62, 'rgba(0,0,0,0.09)');
        gradient.addColorStop(0.78, 'rgba(0,0,0,0.23)');
        gradient.addColorStop(0.90, 'rgba(0,0,0,0.40)');
        gradient.addColorStop(1, 'rgba(0,0,0,0.55)');
    }

    ctx.fillStyle = gradient;
    ctx.fill(ballPath);

    // Ball outline
    ctx.strokeStyle = outline;
    ctx.lineWidth = outlineWidth;
    ctx.stroke(ballPath);

    if (face === "none") {
        return;
    }

    switch (face) {
        case "angry":
            drawAngryFace(ctx, cx, cy, r, outline);
            break;
        case "happy":
            drawPlayerFace(ctx, cx, cy, r, outline, false);
            break;
        case "sad":
            drawPlayerFace(ctx, cx, cy, r, outline, true);
            break;
        default:
            break;
    }

    ctx.restore(); // Entire drawing
}