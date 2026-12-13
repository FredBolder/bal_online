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

function drawEyes05(ctx, size, cx, top, outlineColor) {
    // Cycloop
    const ex = cx;
    const ey = top + size * 0.3;

    const eyePath = new Path2D();
    eyePath.ellipse(
        ex, ey,
        size * 0.09, size * 0.065,
        0, 0, Math.PI * 2
    );

    // White of the eye
    ctx.fillStyle = '#FFFFFF';
    ctx.fill(eyePath);

    // Pupil
    ctx.beginPath();
    ctx.arc(
        ex, ey + size * 0.005,
        size * 0.032,
        0, Math.PI * 2
    );
    ctx.fillStyle = '#171717';
    ctx.fill();

    // Small reflection
    ctx.beginPath();
    ctx.arc(
        ex - size * 0.015,
        ey - size * 0.015,
        size * 0.008,
        0, Math.PI * 2
    );
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Dark eye contours
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.018;
    ctx.stroke(eyePath);
}

function drawEyes06(ctx, size, cx, top, outlineColor, variation, eyebrows) {
    function drawAngryEye(side, variation) {
        const ex = cx + side * size * 0.105;
        const ey = top + size * 0.325;

        ctx.save();
        ctx.translate(ex, ey);
        ctx.scale(side, 1);

        const eyePath = new Path2D();
        const browPath = new Path2D();

        let pupilSize = 0.020;

        switch (variation) {
            case 1: // Classic
                eyePath.moveTo(-size * 0.060, size * 0.012);
                eyePath.quadraticCurveTo(
                    -size * 0.020, -size * 0.055,
                    size * 0.060, -size * 0.035
                );
                eyePath.quadraticCurveTo(
                    size * 0.025, size * 0.040,
                    -size * 0.060, size * 0.012
                );
                eyePath.closePath();

                browPath.moveTo(-size * 0.073, -size * 0.035);
                browPath.quadraticCurveTo(
                    -size * 0.010, -size * 0.068,
                    size * 0.070, -size * 0.105
                );
                browPath.lineTo(size * 0.059, -size * 0.070);
                browPath.quadraticCurveTo(
                    -size * 0.004, -size * 0.043,
                    -size * 0.073, -size * 0.005
                );
                browPath.closePath();
                break;
            case 2: // Narrow and sharp
                eyePath.moveTo(-size * 0.065, size * 0.012);
                eyePath.quadraticCurveTo(
                    -size * 0.010, -size * 0.025,
                    size * 0.065, -size * 0.065
                );
                eyePath.quadraticCurveTo(
                    size * 0.035, -size * 0.005,
                    -size * 0.065, size * 0.012
                );
                eyePath.closePath();

                browPath.moveTo(-size * 0.075, -size * 0.025);
                browPath.quadraticCurveTo(
                    -size * 0.010, -size * 0.060,
                    size * 0.075, -size * 0.115
                );
                browPath.lineTo(size * 0.062, -size * 0.070);
                browPath.quadraticCurveTo(
                    -size * 0.015, -size * 0.043,
                    -size * 0.075, size * 0.005
                );
                browPath.closePath();

                pupilSize = 0.017;
                break;
            case 3: // Round and angry
                eyePath.moveTo(-size * 0.057, size * 0.015);
                eyePath.bezierCurveTo(
                    -size * 0.065, -size * 0.050,
                    -size * 0.020, -size * 0.075,
                    size * 0.018, -size * 0.058
                );
                eyePath.bezierCurveTo(
                    size * 0.068, -size * 0.040,
                    size * 0.072, size * 0.020,
                    size * 0.030, size * 0.045
                );
                eyePath.bezierCurveTo(
                    -size * 0.005, size * 0.065,
                    -size * 0.045, size * 0.050,
                    -size * 0.057, size * 0.015
                );
                eyePath.closePath();

                browPath.moveTo(-size * 0.072, -size * 0.065);
                browPath.quadraticCurveTo(
                    -size * 0.005, -size * 0.110,
                    size * 0.072, -size * 0.115
                );
                browPath.lineTo(size * 0.060, -size * 0.080);
                browPath.quadraticCurveTo(
                    -size * 0.005, -size * 0.075,
                    -size * 0.072, -size * 0.033
                );
                browPath.closePath();

                pupilSize = 0.023;
                break;
            case 4: // Angular
                eyePath.moveTo(-size * 0.065, size * 0.018);
                eyePath.lineTo(-size * 0.020, -size * 0.045);
                eyePath.lineTo(size * 0.065, -size * 0.065);
                eyePath.lineTo(size * 0.043, -size * 0.005);
                eyePath.quadraticCurveTo(
                    -size * 0.005, size * 0.050,
                    -size * 0.065, size * 0.018
                );
                eyePath.closePath();

                browPath.moveTo(-size * 0.078, -size * 0.050);
                browPath.lineTo(-size * 0.010, -size * 0.095);
                browPath.lineTo(size * 0.078, -size * 0.140);
                browPath.lineTo(size * 0.061, -size * 0.095);
                browPath.lineTo(-size * 0.010, -size * 0.060);
                browPath.lineTo(-size * 0.078, -size * 0.020);
                browPath.closePath();

                pupilSize = 0.018;
                break;
            case 5: // Half closed
                eyePath.moveTo(-size * 0.064, size * 0.010);
                eyePath.quadraticCurveTo(
                    -size * 0.015, -size * 0.052,
                    size * 0.065, -size * 0.030
                );
                eyePath.lineTo(size * 0.050, size * 0.012);
                eyePath.quadraticCurveTo(
                    -size * 0.002, size * 0.035,
                    -size * 0.064, size * 0.010
                );
                eyePath.closePath();

                browPath.moveTo(-size * 0.076, -size * 0.070);
                browPath.quadraticCurveTo(
                    -size * 0.010, -size * 0.100,
                    size * 0.075, -size * 0.115
                );
                browPath.lineTo(size * 0.065, -size * 0.060);
                browPath.quadraticCurveTo(
                    -size * 0.010, -size * 0.045,
                    -size * 0.076, -size * 0.023
                );
                browPath.closePath();
                break;
            default:
                ctx.restore();
                return drawAngryEye(side, 1);
        }

        // Eyebrow
        if (eyebrows) {
            ctx.fillStyle = outlineColor;
            ctx.fill(browPath);
        }

        // White of the eye
        ctx.fillStyle = '#F3E9D5';
        ctx.fill(eyePath);

        // Pupil
        ctx.save();
        ctx.clip(eyePath);

        const px = -size * 0.008;
        const py = size * 0.005;

        ctx.beginPath();
        ctx.arc(px, py, size * pupilSize, 0, Math.PI * 2);
        ctx.fillStyle = '#171717';
        ctx.fill();

        ctx.restore();

        // Dark eye contours
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = size * 0.014;
        ctx.lineJoin = 'round';
        ctx.stroke(eyePath);

        ctx.restore();
    }

    for (const side of [-1, 1]) {
        drawAngryEye(side, variation);
    }
}

function drawEyes07(ctx, size, cx, top, outlineColor, variation) {
    // Eyes on stalks
    let eyeRX, eyeRY, eyeRotation;
    let pupilSize, pupilOffsetX, pupilOffsetY;

    switch (variation) {
        case 1: // Normal
            eyeRX = 0.060;
            eyeRY = 0.047;
            eyeRotation = 0;
            pupilSize = 0.021;
            pupilOffsetX = 0.012;
            pupilOffsetY = 0.005;
            break;
        case 2: // Rounder eyes
            eyeRX = 0.057;
            eyeRY = 0.055;
            eyeRotation = 0;
            pupilSize = 0.023;
            pupilOffsetX = 0.010;
            pupilOffsetY = 0.005;
            break;
        case 3: // Narrow tilted eyes
            eyeRX = 0.065;
            eyeRY = 0.038;
            eyeRotation = 0.16;
            pupilSize = 0.022;
            pupilOffsetX = 0.014;
            pupilOffsetY = 0.003;
            break;
        case 4: // Large round eyes
            eyeRX = 0.068;
            eyeRY = 0.068;
            eyeRotation = 0;
            pupilSize = 0.025;
            pupilOffsetX = 0.012;
            pupilOffsetY = 0.005;
            break;
        default:
            return drawEyes07(ctx, size, cx, top, outlineColor, 1);
    }

    for (const side of [-1, 1]) {
        const ex = cx + side * size * 0.14;
        const ey = top + size * 0.145;

        // Eyeball
        ctx.beginPath();
        ctx.ellipse(
            ex, ey,
            size * eyeRX, size * eyeRY,
            -side * eyeRotation,
            0, Math.PI * 2
        );
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        // Eye outline
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = size * 0.014;
        ctx.stroke();

        // Pupil
        ctx.beginPath();
        ctx.arc(
            ex - side * size * pupilOffsetX,
            ey + size * pupilOffsetY,
            size * pupilSize,
            0, Math.PI * 2
        );
        ctx.fillStyle = '#171717';
        ctx.fill();
    }
}


function drawMouth01(ctx, size, cx, top, eyeStalks) {
    const dy = eyeStalks ? size * 0.1 : 0;

    // Inside
    ctx.beginPath();
    ctx.moveTo(cx - (size * 0.105), top + (size * 0.415) + dy);
    ctx.quadraticCurveTo(
        cx, top + (size * 0.37) + dy,
        cx + (size * 0.105), top + (size * 0.415) + dy
    );
    ctx.quadraticCurveTo(
        cx + (size * 0.115), top + (size * 0.49) + dy,
        cx, top + (size * 0.50) + dy
    );
    ctx.quadraticCurveTo(
        cx - (size * 0.115), top + (size * 0.49) + dy,
        cx - (size * 0.105), top + (size * 0.415) + dy
    );
    ctx.closePath();

    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.7)';
    ctx.lineWidth = size * 0.012;
    ctx.stroke();

    function drawTooth(offset, baseY, tipY, width) {
        ctx.beginPath();
        ctx.moveTo(cx + (size * (offset - (width / 2))), top + (size * baseY) + dy);
        ctx.lineTo(cx + (size * offset), top + (size * tipY) + dy);
        ctx.lineTo(cx + (size * (offset + (width / 2))), top + (size * baseY) + dy);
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

function drawMouth02(ctx, size, cx, top, color, variation, eyeStalks) {
    let controlY = 0.37;
    const dy = eyeStalks ? size * 0.1 : 0;
    let widthFactor = 0.022

    switch (variation) {
        case 1:
            controlY = 0.37;
            break;
        case 2:
            controlY = 0.34;
            break;
        case 3:
            controlY = 0.47;
            break;
        case 4:
            controlY = 0.52;
            widthFactor = 0.018;
            break;
        default:
            break;
    }

    ctx.beginPath();
    ctx.moveTo(cx - size * 0.095, top + (size * 0.425) + dy);
    ctx.quadraticCurveTo(
        cx, top + (size * controlY) + dy,
        cx + size * 0.095, top + (size * 0.425) + dy
    );

    ctx.strokeStyle = color;
    ctx.lineWidth = size * widthFactor;
    ctx.stroke();
}

function drawMouth03(ctx, size, cx, top, outlineColor, eyeStalks) {
    // Inside
    const dy = eyeStalks ? size * 0.1 : 0;
    const mouthPath = new Path2D();

    mouthPath.moveTo(cx - (size * 0.13), top + (size * 0.415) + dy);
    mouthPath.quadraticCurveTo(
        cx, top + (size * 0.365) + dy,
        cx + (size * 0.13), top + (size * 0.415) + dy
    );
    mouthPath.bezierCurveTo(
        cx + (size * 0.145), top + (size * 0.465) + dy,
        cx + (size * 0.105), top + (size * 0.515) + dy,
        cx + (size * 0.045), top + (size * 0.525) + dy
    );
    mouthPath.quadraticCurveTo(
        cx, top + (size * 0.54) + dy,
        cx - (size * 0.045), top + (size * 0.525) + dy
    );
    mouthPath.bezierCurveTo(
        cx - (size * 0.105), top + (size * 0.515) + dy,
        cx - (size * 0.145), top + (size * 0.465) + dy,
        cx - (size * 0.13), top + (size * 0.415) + dy
    );
    mouthPath.closePath();

    ctx.fillStyle = '#251313';
    ctx.fill(mouthPath);

    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.stroke(mouthPath);

    function drawMonsterTooth(points) {
        ctx.beginPath();
        ctx.moveTo(cx + (size * points[0][0]), top + (size * points[0][1]) + dy);

        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(
                cx + (size * points[i][0]),
                top + (size * points[i][1]) + dy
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

function drawMouth04(ctx, size, cx, top, outlineColor, eyeStalks) {
    // Mouth opening
    const dy = eyeStalks ? size * 0.1 : 0;
    const mouthPath = new Path2D();

    mouthPath.moveTo(cx - (size * 0.125), top + (size * 0.425) + dy);
    mouthPath.quadraticCurveTo(
        cx - (size * 0.07), top + (size * 0.395) + dy,
        cx, top + (size * 0.415) + dy
    );
    mouthPath.quadraticCurveTo(
        cx + (size * 0.075), top + (size * 0.395) + dy,
        cx + (size * 0.125), top + (size * 0.430) + dy
    );
    mouthPath.quadraticCurveTo(
        cx + (size * 0.145), top + (size * 0.475) + dy,
        cx + (size * 0.095), top + (size * 0.510) + dy
    );
    mouthPath.quadraticCurveTo(
        cx, top + (size * 0.545) + dy,
        cx - (size * 0.095), top + (size * 0.510) + dy
    );
    mouthPath.quadraticCurveTo(
        cx - (size * 0.145), top + (size * 0.475) + dy,
        cx - (size * 0.125), top + (size * 0.425) + dy
    );
    mouthPath.closePath();

    ctx.fillStyle = '#251C19';
    ctx.fill(mouthPath);

    function drawMonsterTooth(points) {
        ctx.beginPath();
        ctx.moveTo(cx + (size * points[0][0]), top + (size * points[0][1]) + dy);

        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(
                cx + (size * points[i][0]),
                top + (size * points[i][1]) + dy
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

    // Large upper fangs
    drawMonsterTooth([
        [-0.125, 0.425],
        [-0.075, 0.411],
        [-0.082, 0.478],
        [-0.105, 0.456]
    ]);

    drawMonsterTooth([
        [0.075, 0.411],
        [0.125, 0.430],
        [0.105, 0.456],
        [0.082, 0.478]
    ]);

    // Smaller upper teeth
    drawMonsterTooth([
        [-0.065, 0.414],
        [-0.025, 0.411],
        [-0.022, 0.455],
        [-0.047, 0.445]
    ]);

    drawMonsterTooth([
        [-0.025, 0.411],
        [0.022, 0.413],
        [0.016, 0.456],
        [-0.005, 0.445]
    ]);

    drawMonsterTooth([
        [0.022, 0.413],
        [0.066, 0.417],
        [0.047, 0.455],
        [0.016, 0.456]
    ]);

    // Large lower fangs
    drawMonsterTooth([
        [-0.095, 0.510],
        [-0.052, 0.525],
        [-0.065, 0.465],
        [-0.080, 0.480]
    ]);

    drawMonsterTooth([
        [0.052, 0.525],
        [0.095, 0.510],
        [0.080, 0.480],
        [0.065, 0.465]
    ]);

    // Smaller lower teeth
    drawMonsterTooth([
        [-0.045, 0.526],
        [-0.005, 0.537],
        [-0.018, 0.485],
        [-0.035, 0.493]
    ]);

    drawMonsterTooth([
        [-0.005, 0.537],
        [0.045, 0.526],
        [0.035, 0.493],
        [0.018, 0.485]
    ]);

    // Mouth outline
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.lineJoin = 'round';
    ctx.stroke(mouthPath);

}

function drawMouth05(ctx, size, cx, top, outlineColor, eyeStalks) {
    const dy = eyeStalks ? size * 0.1 : 0;
    const y = top + dy;

    // Mouth opening
    const mouthPath = new Path2D();

    mouthPath.moveTo(cx - size * 0.13, y + size * 0.425);
    mouthPath.quadraticCurveTo(
        cx, y + size * 0.36,
        cx + size * 0.13, y + size * 0.425
    );
    mouthPath.bezierCurveTo(
        cx + size * 0.145, y + size * 0.49,
        cx + size * 0.09, y + size * 0.535,
        cx, y + size * 0.54
    );
    mouthPath.bezierCurveTo(
        cx - size * 0.09, y + size * 0.535,
        cx - size * 0.145, y + size * 0.49,
        cx - size * 0.13, y + size * 0.425
    );
    mouthPath.closePath();

    ctx.fillStyle = '#351C1C';
    ctx.fill(mouthPath);

    ctx.save();
    ctx.clip(mouthPath);

    // Healthy, neatly aligned teeth
    for (let i = 0; i < 6; i++) {
        const offset = (i - 2.5) * 0.036;
        const width = 0.034;

        const x1 = cx + size * (offset - width / 2);
        const x2 = cx + size * (offset + width / 2);

        // Follow the upper curve of the mouth
        const topY = 0.425 - 0.065 * (1 - (offset / 0.13) ** 2);

        // Slightly curved lower edge
        const bottomY = 0.472 + Math.abs(offset) / 0.09 * 0.008;

        ctx.beginPath();

        ctx.moveTo(x1, y + size * (topY + 0.006));

        ctx.quadraticCurveTo(
            x1, y + size * topY,
            x1 + size * 0.006, y + size * topY
        );

        ctx.lineTo(x2 - size * 0.006, y + size * topY);

        ctx.quadraticCurveTo(
            x2, y + size * topY,
            x2, y + size * (topY + 0.006)
        );

        ctx.lineTo(x2, y + size * (bottomY - 0.008));

        ctx.quadraticCurveTo(
            x2, y + size * bottomY,
            x2 - size * 0.007, y + size * bottomY
        );

        ctx.lineTo(x1 + size * 0.007, y + size * bottomY);

        ctx.quadraticCurveTo(
            x1, y + size * bottomY,
            x1, y + size * (bottomY - 0.008)
        );

        ctx.closePath();

        ctx.fillStyle = '#FFFDF5';
        ctx.fill();

        // Subtle separation between the teeth
        ctx.strokeStyle = '#D6D0C5';
        ctx.lineWidth = size * 0.004;
        ctx.stroke();
    }

    ctx.restore();

    // Mouth outline
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.lineJoin = 'round';
    ctx.stroke(mouthPath);
}

export function drawMonster(ctx, xmin, ymin, xmax, ymax, parameters, color1, color2, color3) {
    if (!Array.isArray(parameters)) {
        return;
    }

    if (parameters.length !== 4) {
        return;
    }

    const p1 = parameters[0];
    const p2 = parameters[1];
    const p3 = parameters[2];
    const p4 = parameters[3];

    const size = Math.min(xmax - xmin, ymax - ymin);
    if (size <= 0) return;

    const cx = (xmin + xmax) / 2;
    const lineWidth = Math.max(0.5, size * (0.025 + (0.020 * 0.02 * (p3 - 50))));
    const groundY = ymax - lineWidth / 2;
    const top = groundY - size;

    const bodyColor = color1;
    const bellyColor = color2;
    const outline = color3;
    const hornColor = '#D8C7A1';

    const eyeStalks = (p1 >= 10 && p1 <= 13);

    // Variations
    let horns = true;
    let ears = true;
    let eyebrows = true;
    let leftHandUp = false;
    let rightHandUp = false;

    if ((p4 & 1) !== 0) {
        horns = false;
    }
    if ((p4 & 2) !== 0) {
        eyebrows = false;
    }
    if ((p4 & 4) !== 0) {
        ears = false;
    }
    if ((p4 & 8) !== 0) {
        leftHandUp = true;
    }
    if ((p4 & 16) !== 0) {
        rightHandUp = true;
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
    if (rightHandUp) {
        drawLimb(
            cx - size * 0.19, top + size * 0.57,
            cx - size * 0.34, top + size * 0.52,
            cx - size * 0.39, top + size * 0.36,
            bodyColor, 0.065
        );
    } else {
        drawLimb(
            cx - size * 0.19, top + size * 0.57,
            cx - size * 0.34, top + size * 0.62,
            cx - size * 0.39, top + size * 0.78,
            bodyColor, 0.065
        );
    }

    if (leftHandUp) {
        drawLimb(
            cx + size * 0.19, top + size * 0.57,
            cx + size * 0.34, top + size * 0.52,
            cx + size * 0.39, top + size * 0.36,
            bodyColor, 0.065
        );
    } else {
        drawLimb(
            cx + size * 0.19, top + size * 0.57,
            cx + size * 0.34, top + size * 0.62,
            cx + size * 0.39, top + size * 0.78,
            bodyColor, 0.065
        );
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

    if (eyeStalks) {
        // Eye stalks
        ctx.save();
        ctx.lineCap = 'round';

        for (const side of [-1, 1]) {
            const path = new Path2D();

            path.moveTo(
                cx + side * size * 0.09, top + size * 0.39
            );
            path.bezierCurveTo(
                cx + side * size * 0.11, top + size * 0.30,
                cx + side * size * 0.18, top + size * 0.25,
                cx + side * size * 0.14, top + size * 0.19
            );

            // Outer contour.
            ctx.strokeStyle = outline;
            ctx.lineWidth = size * 0.075;
            ctx.stroke(path);

            // Inner color.
            ctx.strokeStyle = bodyColor;
            ctx.lineWidth = size * 0.045;
            ctx.stroke(path);
        }
        ctx.restore();
    }

    // Body
    if (eyeStalks) {
        ctx.beginPath();
        ctx.moveTo(cx - size * 0.13, top + size * 0.39);

        ctx.bezierCurveTo(
            cx - size * 0.26, top + size * 0.40,
            cx - size * 0.30, top + size * 0.58,
            cx - size * 0.22, top + size * 0.82
        );

        ctx.bezierCurveTo(
            cx - size * 0.16, top + size * 0.92,
            cx + size * 0.16, top + size * 0.92,
            cx + size * 0.22, top + size * 0.82
        );

        ctx.bezierCurveTo(
            cx + size * 0.30, top + size * 0.58,
            cx + size * 0.26, top + size * 0.40,
            cx + size * 0.13, top + size * 0.39
        );

        ctx.bezierCurveTo(
            cx + size * 0.0867, top + size * 0.3867,
            cx + size * 0.045, top + size * 0.365,
            cx, top + size * 0.365
        );

        ctx.bezierCurveTo(
            cx - size * 0.045, top + size * 0.365,
            cx - size * 0.0867, top + size * 0.3867,
            cx - size * 0.13, top + size * 0.39
        );

        ctx.closePath();

        ctx.fillStyle = bodyColor;
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
    } else {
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
    }

    // Ears
    if (ears && !eyeStalks) {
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

    // Hands
    for (const side of [-1, 1]) {
        let hy = top + size * 0.78;
        if ((rightHandUp && side === -1) || (leftHandUp && side === 1)) {
            hy = top + size * 0.36;
        } else {
            hy = top + size * 0.78;
        }

        const hx = cx + side * size * 0.39;

        ctx.beginPath();
        ctx.arc(hx, hy, size * 0.065, 0, Math.PI * 2);
        ctx.fillStyle = bodyColor;
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
    }

    // Horns
    if (horns && !eyeStalks) {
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
    if (!eyeStalks) {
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
    }

    // Eyes
    switch (p1) {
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
        case 4:
            drawEyes05(ctx, size, cx, top, outline);
            if (eyebrows) {
                drawEyebrows03(ctx, size, cx, top, outline);
            }
            break;
        case 5:
        case 6:
        case 7:
        case 8:
        case 9:
            drawEyes06(ctx, size, cx, top, outline, p1 - 4, eyebrows);
            break;
        case 10:
        case 11:
        case 12:
        case 13:
            drawEyes07(ctx, size, cx, top, outline, p1 - 9);
            break;
        default:
            drawEyes01(ctx, size, cx, top, outline);
            if (eyebrows) {
                drawEyebrows01(ctx, size, cx, top, outline);
            }
            break;
    }

    // Mouth
    switch (p2) {
        case 1:
            drawMouth02(ctx, size, cx, top, outline, 4, eyeStalks);
            break;
        case 2:
            drawMouth02(ctx, size, cx, top, outline, 1, eyeStalks);
            break;
        case 3:
            drawMouth03(ctx, size, cx, top, outline, eyeStalks);
            break;
        case 4:
            drawMouth04(ctx, size, cx, top, outline, eyeStalks);
            break;
        case 5:
        case 6:
            drawMouth02(ctx, size, cx, top, outline, p2 - 3, eyeStalks);
            break;
        case 7:
            drawMouth05(ctx, size, cx, top, outline, eyeStalks);
            break;
        default:
            drawMouth01(ctx, size, cx, top, eyeStalks);
            break;
    }

    ctx.restore();
}

