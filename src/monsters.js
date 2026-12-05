function drawEyebrows01(ctx, size, cx, top, color) {
    for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx + side * size * 0.18, top + size * 0.225);
        ctx.quadraticCurveTo(
            cx + side * size * 0.12, top + size * 0.225,
            cx + side * size * 0.055, top + size * 0.275
        );
        ctx.strokeStyle = color;
        ctx.lineWidth = size * 0.025;
        ctx.stroke();
    }
}

function drawEyebrows02(ctx, size, cx, top, color) {
    for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx + side * size * 0.17, top + size * 0.205);
        ctx.quadraticCurveTo(
            cx + side * size * 0.105, top + size * 0.18,
            cx + side * size * 0.055, top + size * 0.21
        );
        ctx.strokeStyle = color;
        ctx.lineWidth = size * 0.016;
        ctx.stroke();
    }
}

function drawEyebrows03(ctx, size, cx, top, color) {
    // Cycloop.
    const browPath = new Path2D();

    browPath.moveTo(
        cx - size * 0.12, top + size * 0.175
    );
    browPath.quadraticCurveTo(
        cx, top + size * 0.230,
        cx + size * 0.12, top + size * 0.175
    );
    browPath.lineTo(
        cx + size * 0.105, top + size * 0.200
    );
    browPath.quadraticCurveTo(
        cx, top + size * 0.255,
        cx - size * 0.105, top + size * 0.200
    );
    browPath.closePath();

    ctx.fillStyle = color;
    ctx.fill(browPath);
}

function drawEyes01(ctx, size, cx, top, outlineColor) {
    const eyePaths = [];

    for (const side of [-1, 1]) {
        const ex = cx + side * size * 0.105;
        const ey = top + size * 0.325;

        // Eye shape
        const eyePath = new Path2D();
        eyePath.ellipse(
            ex, ey,
            size * 0.052, size * 0.064,
            side * 0.08,
            0, Math.PI * 2
        );

        eyePaths.push(eyePath);

        // White of the eye
        ctx.fillStyle = '#fff3dc';
        ctx.fill(eyePath);

        // Iris
        const ix = ex - side * size * 0.008;
        const iy = ey + size * 0.005;

        ctx.beginPath();
        ctx.arc(ix, iy, size * 0.032, 0, Math.PI * 2);
        ctx.fillStyle = '#65402a';
        ctx.fill();

        // Pupil
        ctx.beginPath();
        ctx.ellipse(
            ix, iy,
            size * 0.017, size * 0.025,
            0, 0, Math.PI * 2
        );
        ctx.fillStyle = '#17120e';
        ctx.fill();
    }

    // Dark eye contours
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.025;

    for (const eyePath of eyePaths) {
        ctx.stroke(eyePath);
    }
}

function drawEyes02(ctx, size, cx, top, outlineColor) {
    for (const side of [-1, 1]) {
        const ex = cx + side * size * 0.105;
        const ey = top + size * 0.315;

        ctx.beginPath();
        ctx.ellipse(ex, ey, size * 0.062, size * 0.078, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = size * 0.009;
        ctx.stroke();

        // Pupil
        ctx.beginPath();
        ctx.ellipse(
            ex + side * size * 0.012,
            ey + size * 0.012,
            size * 0.027, size * 0.042,
            0, 0, Math.PI * 2
        );
        ctx.fillStyle = '#171717';
        ctx.fill();
    }
}

function drawEyes03(ctx, size, cx, top, outlineColor) {
    // Reptile eyes
    const eyePaths = [];

    for (const side of [-1, 1]) {
        const ex = cx + side * size * 0.105;
        const ey = top + size * 0.325;

        // Eye shape
        const eyePath = new Path2D();

        eyePath.moveTo(
            ex - side * size * 0.058,
            ey + size * 0.010
        );
        eyePath.quadraticCurveTo(
            ex - side * size * 0.018,
            ey - size * 0.048,
            ex + side * size * 0.058,
            ey - size * 0.014
        );
        eyePath.quadraticCurveTo(
            ex + side * size * 0.025,
            ey + size * 0.038,
            ex - side * size * 0.058,
            ey + size * 0.010
        );
        eyePath.closePath();

        eyePaths.push(eyePath);

        // White of the eye
        ctx.fillStyle = '#F3E9D5';
        ctx.fill(eyePath);

        // Keep the iris and pupil within the shape of the eye
        ctx.save();
        ctx.clip(eyePath);

        const ix = ex - side * size * 0.010;
        const iy = ey + size * 0.003;

        // Iris
        ctx.beginPath();
        ctx.ellipse(
            ix, iy,
            size * 0.024, size * 0.029,
            0, 0, Math.PI * 2
        );
        ctx.fillStyle = '#D58A29';
        ctx.fill();

        ctx.strokeStyle = '#78451F';
        ctx.lineWidth = size * 0.006;
        ctx.stroke();

        // Vertical pupil
        ctx.beginPath();
        ctx.ellipse(
            ix, iy,
            size * 0.0075, size * 0.022,
            0, 0, Math.PI * 2
        );
        ctx.fillStyle = '#171717';
        ctx.fill();

        // Small light reflection
        ctx.beginPath();
        ctx.arc(
            ix - size * 0.009,
            iy - size * 0.014,
            size * 0.0045,
            0, Math.PI * 2
        );
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        ctx.restore();
    }

    // Dark eye contours
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.lineJoin = 'round';

    for (const eyePath of eyePaths) {
        ctx.stroke(eyePath);
    }
}

function drawEyes04(ctx, size, cx, top, outlineColor) {
    // Cycloop
    const ex = cx;
    const ey = top + size * 0.3;

    const eyePath = new Path2D();

    eyePath.moveTo(ex - size * 0.09, ey + size * 0.005);
    eyePath.bezierCurveTo(
        ex - size * 0.075, ey - size * 0.058,
        ex - size * 0.025, ey - size * 0.065,
        ex, ey - size * 0.065
    );
    eyePath.bezierCurveTo(
        ex + size * 0.042, ey - size * 0.065,
        ex + size * 0.075, ey - size * 0.035,
        ex + size * 0.09, ey + size * 0.005
    );
    eyePath.bezierCurveTo(
        ex + size * 0.06, ey + size * 0.058,
        ex + size * 0.02, ey + size * 0.065,
        ex, ey + size * 0.060
    );
    eyePath.bezierCurveTo(
        ex - size * 0.05, ey + size * 0.055,
        ex - size * 0.075, ey + size * 0.035,
        ex - size * 0.09, ey + size * 0.005
    );
    eyePath.closePath();

    // White of the eye
    ctx.fillStyle = '#F3E9D5';
    ctx.fill(eyePath);

    // Iris
    ctx.save();
    ctx.clip(eyePath);

    ctx.beginPath();
    ctx.ellipse(
        ex, ey + size * 0.003,
        size * 0.039, size * 0.047,
        0, 0, Math.PI * 2
    );
    ctx.fillStyle = '#D58A29';
    ctx.fill();

    ctx.strokeStyle = '#78451F';
    ctx.lineWidth = size * 0.007;
    ctx.stroke();

    // Pupil
    ctx.beginPath();
    ctx.arc(
        ex, ey + size * 0.003,
        size * 0.025,
        0, Math.PI * 2
    );
    ctx.fillStyle = '#171717';
    ctx.fill();

    // Small light reflection
    ctx.beginPath();
    ctx.arc(
        ex - size * 0.014,
        ey - size * 0.014,
        size * 0.007,
        0, Math.PI * 2
    );
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    ctx.restore();

    // Dark eye contours
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.018;
    ctx.lineJoin = 'round';
    ctx.stroke(eyePath);
}

function drawMouth01(ctx, size, cx, top) {
    // Inside
    ctx.beginPath();
    ctx.moveTo(cx - size * 0.105, top + size * 0.415);
    ctx.quadraticCurveTo(
        cx, top + size * 0.37,
        cx + size * 0.105, top + size * 0.415
    );
    ctx.quadraticCurveTo(
        cx + size * 0.115, top + size * 0.49,
        cx, top + size * 0.50
    );
    ctx.quadraticCurveTo(
        cx - size * 0.115, top + size * 0.49,
        cx - size * 0.105, top + size * 0.415
    );
    ctx.closePath();

    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.7)';
    ctx.lineWidth = size * 0.012;
    ctx.stroke();

    function drawTooth(offset, baseY, tipY, width) {
        ctx.beginPath();
        ctx.moveTo(cx + size * (offset - width / 2), top + size * baseY);
        ctx.lineTo(cx + size * offset, top + size * tipY);
        ctx.lineTo(cx + size * (offset + width / 2), top + size * baseY);
        ctx.closePath();

        ctx.fillStyle = '#fff0d0';
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.65)';
        ctx.lineWidth = size * 0.006;
        ctx.stroke();
    }

    // Upper teeth
    drawTooth(-0.075, 0.414, 0.452, 0.035);
    drawTooth(-0.025, 0.401, 0.450, 0.035);
    drawTooth(0.025, 0.401, 0.450, 0.035);
    drawTooth(0.075, 0.414, 0.452, 0.035);

    // Lower teeth
    drawTooth(-0.055, 0.482, 0.455, 0.038);
    drawTooth(0.000, 0.495, 0.458, 0.038);
    drawTooth(0.055, 0.482, 0.455, 0.038);
}

function drawMouth02(ctx, size, cx, top, color) {
    ctx.beginPath();
    ctx.moveTo(cx - size * 0.095, top + size * 0.425);
    ctx.quadraticCurveTo(
        cx, top + size * 0.52,
        cx + size * 0.095, top + size * 0.425
    );
    ctx.strokeStyle = color;
    ctx.lineWidth = size * 0.018;
    ctx.stroke();
}

function drawMouth03(ctx, size, cx, top, color) {
    ctx.beginPath();
    ctx.moveTo(cx - size * 0.095, top + size * 0.425);
    ctx.quadraticCurveTo(
        cx, top + size * 0.37,
        cx + size * 0.095, top + size * 0.425
    );
    ctx.strokeStyle = color;
    ctx.lineWidth = size * 0.022;
    ctx.stroke();
}

function drawMouth04(ctx, size, cx, top, outlineColor) {
    // Inside
    const mouthPath = new Path2D();

    mouthPath.moveTo(cx - size * 0.13, top + size * 0.415);
    mouthPath.quadraticCurveTo(
        cx, top + size * 0.365,
        cx + size * 0.13, top + size * 0.415
    );
    mouthPath.bezierCurveTo(
        cx + size * 0.145, top + size * 0.465,
        cx + size * 0.105, top + size * 0.515,
        cx + size * 0.045, top + size * 0.525
    );
    mouthPath.quadraticCurveTo(
        cx, top + size * 0.54,
        cx - size * 0.045, top + size * 0.525
    );
    mouthPath.bezierCurveTo(
        cx - size * 0.105, top + size * 0.515,
        cx - size * 0.145, top + size * 0.465,
        cx - size * 0.13, top + size * 0.415
    );
    mouthPath.closePath();

    ctx.fillStyle = '#251313';
    ctx.fill(mouthPath);

    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.stroke(mouthPath);

    function drawMonsterTooth(points) {
        ctx.beginPath();
        ctx.moveTo(cx + size * points[0][0], top + size * points[0][1]);

        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(
                cx + size * points[i][0],
                top + size * points[i][1]
            );
        }

        ctx.closePath();
        ctx.fillStyle = '#E8D6B2';
        ctx.fill();

        ctx.strokeStyle = '#59402E';
        ctx.lineWidth = size * 0.007;
        ctx.lineJoin = 'round';
        ctx.stroke();
    }

    // Large upper canines
    drawMonsterTooth([
        [-0.125, 0.410],
        [-0.065, 0.400],
        [-0.075, 0.485],
        [-0.105, 0.458]
    ]);

    drawMonsterTooth([
        [0.065, 0.400],
        [0.125, 0.410],
        [0.105, 0.458],
        [0.075, 0.485]
    ]);

    // Irregular upper teeth
    drawMonsterTooth([
        [-0.078, 0.402],
        [-0.032, 0.390],
        [-0.018, 0.457],
        [-0.045, 0.438]
    ]);

    drawMonsterTooth([
        [-0.032, 0.390],
        [0.015, 0.390],
        [0.005, 0.450],
        [-0.018, 0.457]
    ]);

    drawMonsterTooth([
        [0.015, 0.390],
        [0.065, 0.402],
        [0.045, 0.442],
        [0.005, 0.450]
    ]);

    // Large lower teeth
    drawMonsterTooth([
        [-0.105, 0.503],
        [-0.055, 0.522],
        [-0.075, 0.465],
        [-0.095, 0.480]
    ]);

    drawMonsterTooth([
        [0.055, 0.522],
        [0.105, 0.503],
        [0.095, 0.480],
        [0.075, 0.465]
    ]);

    // Small, crooked lower teeth
    drawMonsterTooth([
        [-0.052, 0.523],
        [-0.008, 0.532],
        [-0.025, 0.481],
        [-0.040, 0.493]
    ]);

    drawMonsterTooth([
        [-0.008, 0.532],
        [0.042, 0.523],
        [0.020, 0.482],
        [0.005, 0.490]
    ]);

    drawMonsterTooth([
        [0.042, 0.523],
        [0.075, 0.514],
        [0.055, 0.480],
        [0.020, 0.482]
    ]);
}

export function drawMonster(ctx, xmin, ymin, xmax, ymax, parameters, color1, color2, color3) {
    if (!Array.isArray(parameters)) {
        return;
    }

    if (parameters.length !== 4) {
        return;
    }

    const size = Math.min(xmax - xmin, ymax - ymin);
    if (size <= 0) return;

    const cx = (xmin + xmax) / 2;
    const lineWidth = Math.max(0.5, size * (0.025 + (0.020 * 0.02 * (parameters[2] - 50))));
    const groundY = ymax - lineWidth / 2;
    const top = groundY - size;

    const bodyColor = color1;
    const bellyColor = color2;
    const outline = color3;
    const hornColor = '#D8C7A1';

    // Variations
    let horns = true;
    let ears = true;
    let eyebrows = true;

    switch (parameters[3]) {
        case 1:
            horns = false;
            break;
        case 2:
            eyebrows = false;
            break;
        case 3:
            horns = false;
            eyebrows = false;
            break;
        case 4:
            ears = false;
            break;
        case 5:
            ears = false;
            horns = false;
            break;
        case 6:
            ears = false;
            eyebrows = false;
            break;
        default:
            break;
    }

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    function drawLimb(x1, y1, x2, y2, x3, y3, color, width = 0.07) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(x2, y2, x3, y3);

        ctx.strokeStyle = outline;
        ctx.lineWidth = size * (width + 0.035);
        ctx.stroke();

        ctx.strokeStyle = color;
        ctx.lineWidth = size * width;
        ctx.stroke();
    }

    // Arms
    drawLimb(
        cx - size * 0.19, top + size * 0.57,
        cx - size * 0.34, top + size * 0.62,
        cx - size * 0.39, top + size * 0.78,
        bodyColor, 0.065
    );

    drawLimb(
        cx + size * 0.19, top + size * 0.57,
        cx + size * 0.34, top + size * 0.62,
        cx + size * 0.39, top + size * 0.78,
        bodyColor, 0.065
    );

    // Hands
    for (const side of [-1, 1]) {
        const hx = cx + side * size * 0.39;
        const hy = top + size * 0.78;

        ctx.beginPath();
        ctx.arc(hx, hy, size * 0.065, 0, Math.PI * 2);
        ctx.fillStyle = bodyColor;
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
    }

    // Legs
    drawLimb(
        cx - size * 0.105, top + size * 0.79,
        cx - size * 0.13, top + size * 0.86,
        cx - size * 0.16, groundY - size * 0.055,
        bodyColor, 0.075
    );

    drawLimb(
        cx + size * 0.105, top + size * 0.79,
        cx + size * 0.13, top + size * 0.86,
        cx + size * 0.16, groundY - size * 0.055,
        bodyColor, 0.075
    );

    // Feet
    for (const side of [-1, 1]) {
        const fx = cx + side * size * 0.15;

        ctx.beginPath();
        ctx.moveTo(fx + side * size * 0.10, groundY - size * 0.09);
        ctx.bezierCurveTo(
            fx + side * size * 0.15, groundY - size * 0.08,
            fx + side * size * 0.14, groundY - size * 0.015,
            fx + side * size * 0.07, groundY
        );
        ctx.bezierCurveTo(
            fx, groundY + size * 0.005,
            fx - side * size * 0.13, groundY - size * 0.005,
            fx - side * size * 0.12, groundY - size * 0.055
        );
        ctx.lineTo(fx - side * size * 0.075, groundY - size * 0.10);
        ctx.closePath();

        ctx.fillStyle = bodyColor;
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
    }

    // Body
    ctx.beginPath();
    ctx.moveTo(cx - size * 0.18, top + size * 0.48);
    ctx.bezierCurveTo(
        cx - size * 0.29, top + size * 0.54,
        cx - size * 0.28, top + size * 0.76,
        cx - size * 0.21, top + size * 0.85
    );
    ctx.bezierCurveTo(
        cx - size * 0.16, top + size * 0.91,
        cx + size * 0.16, top + size * 0.91,
        cx + size * 0.21, top + size * 0.85
    );
    ctx.bezierCurveTo(
        cx + size * 0.28, top + size * 0.76,
        cx + size * 0.29, top + size * 0.54,
        cx + size * 0.18, top + size * 0.48
    );
    ctx.closePath();

    ctx.fillStyle = bodyColor;
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    // Belly
    ctx.beginPath();
    ctx.ellipse(
        cx, top + size * 0.71,
        size * 0.125, size * 0.145,
        0, 0, Math.PI * 2
    );
    ctx.fillStyle = bellyColor;
    ctx.fill();

    // Ears
    if (ears) {
        for (const side of [-1, 1]) {
            ctx.beginPath();
            ctx.ellipse(
                cx + side * size * 0.275,
                top + size * 0.34,
                size * 0.075, size * 0.09,
                side * 0.2, 0, Math.PI * 2
            );
            ctx.fillStyle = bodyColor;
            ctx.fill();
            ctx.strokeStyle = outline;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
        }
    }

    // Horns
    if (horns) {
        for (const side of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + side * size * 0.13, top + size * 0.19);
            ctx.quadraticCurveTo(
                cx + side * size * 0.19, top + size * 0.02,
                cx + side * size * 0.265, top + size * 0.075
            );
            ctx.quadraticCurveTo(
                cx + side * size * 0.24, top + size * 0.16,
                cx + side * size * 0.22, top + size * 0.21
            );
            ctx.closePath();

            ctx.fillStyle = hornColor;
            ctx.fill();
            ctx.strokeStyle = outline;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
        }
    }

    // Head
    ctx.beginPath();
    ctx.ellipse(
        cx, top + size * 0.345,
        size * 0.29, size * 0.235,
        0, 0, Math.PI * 2
    );
    ctx.fillStyle = bodyColor;
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    // Eyes
    switch (parameters[0]) {
        case 1:
            drawEyes02(ctx, size, cx, top, outline);
            if (eyebrows) {
                drawEyebrows02(ctx, size, cx, top, outline);
            }
            break;
        case 2:
            drawEyes03(ctx, size, cx, top, outline);
            if (eyebrows) {
                drawEyebrows01(ctx, size, cx, top, outline);
            }
            break;
        case 3:
            drawEyes04(ctx, size, cx, top, outline);
            if (eyebrows) {
                drawEyebrows03(ctx, size, cx, top, outline);
            }
            break;
        default:
            drawEyes01(ctx, size, cx, top, outline);
            if (eyebrows) {
                drawEyebrows01(ctx, size, cx, top, outline);
            }
            break;
    }

    // Mouth
    switch (parameters[1]) {
        case 1:
            drawMouth02(ctx, size, cx, top, outline);
            break;
        case 2:
            drawMouth03(ctx, size, cx, top, outline);
            break;
        case 3:
            drawMouth04(ctx, size, cx, top, outline);
            break;
        default:
            drawMouth01(ctx, size, cx, top);
            break;
    }

    ctx.restore();
}

