function drawBodyVariation(ctx, cx, top, size, bodyColor, outline, lineWidth, bodyOffsetY = 0, bottomOffset = 0) {
    const headScale = 0.9;
    const headCenterY = 0.35;

    // Clamp bottomOffset to 0-1
    bottomOffset = Math.max(0, Math.min(1, bottomOffset));

    // Vertical compression of the lower half of the body
    const bodyJoinY = 0.594266;
    const bodyScale = 1 - bottomOffset * 0.65;

    const hx = value => cx + size * value * headScale;

    const hy = value =>
        top + size * (headCenterY + (value - headCenterY) * headScale) + bodyOffsetY;

    // Original Y coordinates (head and upper body)
    const by = value => top + size * value + bodyOffsetY;

    // Compressed Y coordinates (lower body)
    const bodyY = value =>
        by(bodyJoinY + (value - bodyJoinY) * bodyScale);

    ctx.beginPath();

    // Top and right side of head
    ctx.moveTo(cx, hy(0.115));

    ctx.bezierCurveTo(
        hx(0.17), hy(0.115),
        hx(0.275), hy(0.15),
        hx(0.285), hy(0.255)
    );

    ctx.bezierCurveTo(
        hx(0.297), hy(0.291),
        hx(0.301), hy(0.327),
        hx(0.29732), hy(0.36204)
    );

    // Right transition to body
    ctx.bezierCurveTo(
        cx + size * 0.26024, by(0.430836),
        cx + size * 0.261066, by(0.524266),
        cx + size * 0.261186, by(0.594266)
    );

    // Right side of body
    ctx.bezierCurveTo(
        cx + size * 0.2613, bodyY(0.65935),
        cx + size * 0.248, bodyY(0.736),
        cx + size * 0.22, bodyY(0.82)
    );

    // Bottom
    ctx.bezierCurveTo(
        cx + size * 0.16, bodyY(0.92),
        cx - size * 0.16, bodyY(0.92),
        cx - size * 0.22, bodyY(0.82)
    );

    // Left side of body
    ctx.bezierCurveTo(
        cx - size * 0.248, bodyY(0.736),
        cx - size * 0.2613, bodyY(0.65935),
        cx - size * 0.261186, by(0.594266)
    );

    // Left transition to head
    ctx.bezierCurveTo(
        cx - size * 0.261066, by(0.524266),
        cx - size * 0.26024, by(0.430836),
        hx(-0.29732), hy(0.36204)
    );

    // Left side of head
    ctx.bezierCurveTo(
        hx(-0.301), hy(0.327),
        hx(-0.297), hy(0.291),
        hx(-0.285), hy(0.255)
    );

    ctx.bezierCurveTo(
        hx(-0.275), hy(0.15),
        hx(-0.17), hy(0.115),
        cx, hy(0.115)
    );

    ctx.closePath();

    ctx.fillStyle = bodyColor;
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
}

function drawHead01(ctx, size, cx, top, bodyColor, outline, lineWidth, variation = 1) {
    let headScale = 1;

    switch (variation) {
        case 2:
            headScale = 0.9;
            break;
        case 3:
            headScale = 0.9;
            break;
        default:
            break;
    }

    const headPath = new Path2D();

    switch (variation) {
        case 1: // Original elliptical head
            headPath.ellipse(
                cx, top + size * 0.345,
                size * 0.29, size * 0.235,
                0, 0, Math.PI * 2
            );
            break;

        case 2: // Organic head with narrower chin
            headPath.moveTo(cx, top + size * 0.11);

            headPath.bezierCurveTo(
                cx + size * 0.16, top + size * 0.11,
                cx + size * 0.275, top + size * 0.17,
                cx + size * 0.29, top + size * 0.285
            );

            headPath.bezierCurveTo(
                cx + size * 0.305, top + size * 0.375,
                cx + size * 0.265, top + size * 0.475,
                cx + size * 0.19, top + size * 0.535
            );

            headPath.bezierCurveTo(
                cx + size * 0.135, top + size * 0.58,
                cx + size * 0.07, top + size * 0.585,
                cx, top + size * 0.585
            );

            headPath.bezierCurveTo(
                cx - size * 0.07, top + size * 0.585,
                cx - size * 0.135, top + size * 0.58,
                cx - size * 0.19, top + size * 0.535
            );

            headPath.bezierCurveTo(
                cx - size * 0.265, top + size * 0.475,
                cx - size * 0.305, top + size * 0.375,
                cx - size * 0.29, top + size * 0.285
            );

            headPath.bezierCurveTo(
                cx - size * 0.275, top + size * 0.17,
                cx - size * 0.16, top + size * 0.11,
                cx, top + size * 0.11
            );

            headPath.closePath();
            break;

        case 3: // Broad cheeks and robust jaw
            headPath.moveTo(cx, top + size * 0.115);

            headPath.bezierCurveTo(
                cx + size * 0.17, top + size * 0.115,
                cx + size * 0.275, top + size * 0.15,
                cx + size * 0.285, top + size * 0.255
            );

            headPath.bezierCurveTo(
                cx + size * 0.315, top + size * 0.345,
                cx + size * 0.295, top + size * 0.435,
                cx + size * 0.23, top + size * 0.51
            );

            headPath.bezierCurveTo(
                cx + size * 0.19, top + size * 0.56,
                cx + size * 0.115, top + size * 0.585,
                cx, top + size * 0.585
            );

            headPath.bezierCurveTo(
                cx - size * 0.115, top + size * 0.585,
                cx - size * 0.19, top + size * 0.56,
                cx - size * 0.23, top + size * 0.51
            );

            headPath.bezierCurveTo(
                cx - size * 0.295, top + size * 0.435,
                cx - size * 0.315, top + size * 0.345,
                cx - size * 0.285, top + size * 0.255
            );

            headPath.bezierCurveTo(
                cx - size * 0.275, top + size * 0.15,
                cx - size * 0.17, top + size * 0.115,
                cx, top + size * 0.115
            );

            headPath.closePath();
            break;

        default:
            headPath.ellipse(
                cx, top + size * 0.345,
                size * 0.29, size * 0.235,
                0, 0, Math.PI * 2
            );
    }

    // Scale around the center of the original head
    ctx.save();

    const headCenterY = top + size * 0.345;

    ctx.translate(cx, headCenterY);
    ctx.scale(headScale, headScale);
    ctx.translate(-cx, -headCenterY);

    ctx.fillStyle = bodyColor;
    ctx.fill(headPath);

    ctx.strokeStyle = outline;
    ctx.lineWidth = lineWidth;
    ctx.stroke(headPath);

    ctx.restore();
}

function drawHorns01(ctx, size, cx, top, hornColor, outline, lineWidth, variation = 1) {
    const hornScale = 1;
    const HornHeight2 = 0.14;
    const HornWidth2 = 0.042;

    const hornPath = new Path2D();

    switch (variation) {
        case 1: // Two horns
            for (const side of [-1, 1]) {
                ctx.save();
                ctx.translate(cx, top + size * 0.19);
                ctx.scale(side * hornScale, hornScale);
                ctx.translate(-cx, -(top + size * 0.19));

                const path = new Path2D();

                path.moveTo(cx + size * 0.13, top + size * 0.19);
                path.quadraticCurveTo(
                    cx + size * 0.19, top + size * 0.02,
                    cx + size * 0.265, top + size * 0.075
                );
                path.quadraticCurveTo(
                    cx + size * 0.24, top + size * 0.16,
                    cx + size * 0.22, top + size * 0.21
                );
                path.closePath();

                ctx.fillStyle = hornColor;
                ctx.fill(path);

                ctx.strokeStyle = outline;
                ctx.lineWidth = lineWidth;
                ctx.stroke(path);

                ctx.restore();
            }
            return;
        case 2: // Single pointed central horn
            {
                const baseY = 0.19;
                const tipY = baseY - HornHeight2;
                const width = HornWidth2;

                hornPath.moveTo(
                    cx - size * width, top + size * baseY
                );

                // Left curved side towards the sharp tip.
                hornPath.bezierCurveTo(
                    cx - size * width * 1.35, top + size * (baseY - 0.035),
                    cx - size * width * 0.75, top + size * (tipY + 0.035),
                    cx + size * 0.008, top + size * tipY
                );

                // Right curved side.
                hornPath.bezierCurveTo(
                    cx + size * width * 0.8, top + size * (tipY + 0.035),
                    cx + size * width * 1.35, top + size * (baseY - 0.035),
                    cx + size * width, top + size * baseY
                );

                // Rounded base.
                hornPath.quadraticCurveTo(
                    cx, top + size * (baseY + 0.015),
                    cx - size * width, top + size * baseY
                );

                hornPath.closePath();
                break;
            }
        default:
            return;
    }

    // Scale around the base of the central horn
    ctx.save();

    const hornCenterY = top + size * 0.19;

    ctx.translate(cx, hornCenterY);
    ctx.scale(hornScale, hornScale);
    ctx.translate(-cx, -hornCenterY);

    ctx.fillStyle = hornColor;
    ctx.fill(hornPath);

    ctx.strokeStyle = outline;
    ctx.lineWidth = lineWidth;
    ctx.stroke(hornPath);

    ctx.restore();
}

function drawEars01(ctx, size, cx, top, headScale, bodyColor, outline, lineWidth, variation) {
    let earScale = 1;

    switch (variation) {
        case 1:
        case 2:
        case 6:
        case 7:
            earScale = 0.7;
            break;
        case 3:
            earScale = 0.85;
            break;
        case 4:
            earScale = 0.8;
            break;
        case 5:
            earScale = 1;
            break;
        default:
            break;
    }

    const headCenterY = top + size * 0.345;

    // Apply the same scaling as the head
    ctx.save();

    ctx.translate(cx, headCenterY);
    ctx.scale(headScale, headScale);
    ctx.translate(-cx, -headCenterY);

    for (const side of [-1, 1]) {
        const ex = cx + side * size * 0.275;
        const ey = top + size * 0.34;

        ctx.save();
        ctx.translate(ex, ey);
        ctx.scale(side * earScale, earScale);

        const earPath = new Path2D();

        switch (variation) {
            case 0: // Normal ears
                earPath.ellipse(
                    0, 0,
                    size * 0.075, size * 0.09,
                    0.2, 0, Math.PI * 2
                );
                break;

            case 1: { // Elf ears
                const pt1 = { x: -size * 0.04, y: -size * 0.04 };
                const pt2 = { x: size * 0.215, y: -size * 0.25 };
                const pt3 = { x: -size * 0.04, y: size * 0.08 };

                const cp1 = { x: size * 0.03, y: -size * 0.15 };
                const cp2 = { x: size * 0.08, y: size * 0.09 };

                earPath.moveTo(pt1.x, pt1.y);
                // Upper contour: pt1 -> pt2
                earPath.quadraticCurveTo(cp1.x, cp1.y, pt2.x, pt2.y);
                // Lower contour: pt2 -> pt3
                earPath.quadraticCurveTo(cp2.x, cp2.y, pt3.x, pt3.y);
                earPath.closePath();
                break;
            }

            case 2: { // Goblin ears
                const pt1 = { x: -size * 0.045, y: -size * 0.045 };
                const pt2 = { x: size * 0.19, y: -size * 0.19 };
                const pt3 = { x: -size * 0.045, y: size * 0.10 };

                const cp1 = { x: size * 0.025, y: -size * 0.13 };
                const cp2 = { x: size * 0.085, y: size * 0.15 };

                earPath.moveTo(pt1.x, pt1.y);
                earPath.quadraticCurveTo(cp1.x, cp1.y, pt2.x, pt2.y);
                earPath.quadraticCurveTo(cp2.x, cp2.y, pt3.x, pt3.y);
                earPath.closePath();
                break;
            }

            case 3: // Broad goblin ears
                earPath.moveTo(-size * 0.13, -size * 0.075);

                earPath.bezierCurveTo(
                    -size * 0.07, -size * 0.14,
                    size * 0.08, -size * 0.14,
                    size * 0.205, -size * 0.035
                );

                earPath.bezierCurveTo(
                    size * 0.17, size * 0.015,
                    size * 0.105, size * 0.08,
                    size * 0.025, size * 0.09
                );

                earPath.bezierCurveTo(
                    -size * 0.06, size * 0.10,
                    -size * 0.15, size * 0.025,
                    -size * 0.13, -size * 0.075
                );

                earPath.closePath();
                break;

            case 4: { // Troll ears
                const pt1 = { x: -size * 0.05, y: -size * 0.045 };
                const pt2 = { x: size * 0.19, y: -size * 0.025 };
                const pt3 = { x: -size * 0.05, y: size * 0.10 };

                const cp1 = { x: size * 0.065, y: -size * 0.145 };
                const cp2 = { x: size * 0.09, y: size * 0.16 };

                earPath.moveTo(pt1.x, pt1.y);
                earPath.quadraticCurveTo(cp1.x, cp1.y, pt2.x, pt2.y);
                earPath.quadraticCurveTo(cp2.x, cp2.y, pt3.x, pt3.y);
                earPath.closePath();
                break;
            }

            case 5: // Normal ears
                earPath.ellipse(
                    0, 0,
                    size * 0.09, size * 0.09,
                    0.2, 0, Math.PI * 2
                );
                break;

            case 6: { // Demon ears
                const pt1 = { x: -size * 0.045, y: -size * 0.04 };
                const pt2 = { x: size * 0.235, y: -size * 0.145 };
                const pt3 = { x: -size * 0.05, y: size * 0.085 };

                const cp1 = { x: size * 0.055, y: -size * 0.18 };
                const cp2 = { x: size * 0.14, y: size * 0.015 };

                earPath.moveTo(pt1.x, pt1.y);
                earPath.quadraticCurveTo(cp1.x, cp1.y, pt2.x, pt2.y);
                earPath.quadraticCurveTo(cp2.x, cp2.y, pt3.x, pt3.y);
                earPath.closePath();
                break;
            }

            case 7: { // Alien ears
                const pt1 = { x: -size * 0.045, y: -size * 0.04 };
                const pt2 = { x: size * 0.22, y: -size * 0.035 };
                const pt3 = { x: -size * 0.045, y: size * 0.085 };

                const cp1 = { x: size * 0.075, y: -size * 0.15 };
                const cp2 = { x: size * 0.13, y: size * 0.145 };

                earPath.moveTo(pt1.x, pt1.y);
                earPath.quadraticCurveTo(cp1.x, cp1.y, pt2.x, pt2.y);
                earPath.quadraticCurveTo(cp2.x, cp2.y, pt3.x, pt3.y);
                earPath.closePath();
                break;
            }

            default:
                ctx.restore();
                continue;
        }

        ctx.fillStyle = bodyColor;
        ctx.fill(earPath);

        ctx.strokeStyle = outline;
        ctx.lineWidth = lineWidth;
        ctx.stroke(earPath);

        ctx.restore();
    }

    ctx.restore();
}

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
    const sides = variation === 9 ? [0] : [-1, 1];

    function drawAngryEye(side, variation) {
        const ex = cx + side * size * 0.105;
        const ey = top + size * 0.325;

        ctx.save();
        ctx.translate(ex, ey);
        ctx.scale(side === 0 ? 1 : side, 1);

        const eyePath = new Path2D();
        const browPath = variation === 9 ? null : new Path2D();

        let pupilSize = 0.020;
        let pupilX = -size * 0.008;
        let pupilY = size * 0.005;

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

            case 6: // Bulging
                eyePath.moveTo(-size * 0.060, size * 0.015);
                eyePath.bezierCurveTo(
                    -size * 0.075, -size * 0.045,
                    -size * 0.035, -size * 0.080,
                    size * 0.010, -size * 0.072
                );
                eyePath.bezierCurveTo(
                    size * 0.060, -size * 0.065,
                    size * 0.078, -size * 0.015,
                    size * 0.060, size * 0.030
                );
                eyePath.bezierCurveTo(
                    size * 0.035, size * 0.075,
                    -size * 0.030, size * 0.070,
                    -size * 0.060, size * 0.015
                );
                eyePath.closePath();

                browPath.moveTo(-size * 0.080, -size * 0.055);
                browPath.quadraticCurveTo(
                    -size * 0.015, -size * 0.105,
                    size * 0.075, -size * 0.120
                );
                browPath.lineTo(size * 0.085, -size * 0.160);
                browPath.quadraticCurveTo(
                    size * 0.005, -size * 0.135,
                    -size * 0.085, -size * 0.095
                );
                browPath.closePath();

                pupilSize = 0.023;
                break;

            case 7:
                eyePath.moveTo(-size * 0.067, size * 0.020);
                eyePath.quadraticCurveTo(
                    -size * 0.020, -size * 0.030,
                    size * 0.060, -size * 0.052
                );
                eyePath.quadraticCurveTo(
                    size * 0.075, -size * 0.010,
                    size * 0.050, size * 0.025
                );
                eyePath.quadraticCurveTo(
                    -size * 0.005, size * 0.060,
                    -size * 0.067, size * 0.020
                );
                eyePath.closePath();

                browPath.moveTo(-size * 0.080, -size * 0.045);
                browPath.quadraticCurveTo(
                    -size * 0.010, -size * 0.105,
                    size * 0.070, -size * 0.105
                );
                browPath.lineTo(size * 0.080, -size * 0.140);
                browPath.quadraticCurveTo(
                    size * 0.005, -size * 0.110,
                    -size * 0.080, -size * 0.065
                );
                browPath.closePath();

                pupilSize = 0.018;
                break;

            case 8:
                eyePath.moveTo(-size * 0.060, size * 0.020);
                eyePath.lineTo(-size * 0.045, -size * 0.040);
                eyePath.quadraticCurveTo(
                    -size * 0.010, -size * 0.075,
                    size * 0.025, -size * 0.055
                );
                eyePath.quadraticCurveTo(
                    size * 0.072, -size * 0.025,
                    size * 0.060, size * 0.030
                );
                eyePath.quadraticCurveTo(
                    size * 0.010, size * 0.060,
                    -size * 0.060, size * 0.020
                );
                eyePath.closePath();

                browPath.moveTo(-size * 0.080, -size * 0.060);
                browPath.lineTo(-size * 0.040, -size * 0.110);
                browPath.lineTo(size * 0.015, -size * 0.120);
                browPath.lineTo(size * 0.080, -size * 0.160);
                browPath.lineTo(size * 0.065, -size * 0.105);
                browPath.lineTo(size * 0.010, -size * 0.090);
                browPath.lineTo(-size * 0.080, -size * 0.045);
                browPath.closePath();

                pupilSize = 0.019;
                break;

            case 9: // Cyclops
                eyePath.ellipse(
                    0, -size * 0.03,
                    size * 0.06, size * 0.065,
                    0, 0, Math.PI * 2
                );

                pupilSize = 0.024;
                pupilX = 0;
                pupilY = -size * 0.03;
                break;

            default:
                ctx.restore();
                return drawAngryEye(side, 1);

        }

        // Eyebrow
        if (eyebrows && browPath) {
            ctx.fillStyle = outlineColor;
            ctx.fill(browPath);
        }

        // White of the eye
        ctx.fillStyle = '#F3E9D5';
        ctx.fill(eyePath);

        // Pupil
        ctx.save();
        ctx.clip(eyePath);

        const px = pupilX;
        const py = pupilY;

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

    for (const side of sides) {
        drawAngryEye(side, variation);
    }
}

function drawEyes07(ctx, size, cx, top, bodyColor, outlineColor, variation) {
    // Eyes on stalks
    let eyeRX, eyeRY, eyeRotation;
    let pupilSize, pupilOffsetX, pupilOffsetY;

    // Stalks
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

        // Outer contour
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = size * 0.075;
        ctx.stroke(path);

        // Inner color
        ctx.strokeStyle = bodyColor;
        ctx.lineWidth = size * 0.045;
        ctx.stroke(path);
    }

    if (variation === 5) {
        // Middle stalk
        const path = new Path2D();

        path.moveTo(cx, top + size * 0.39);
        path.bezierCurveTo(
            cx - size * 0.015, top + size * 0.30,
            cx + size * 0.015, top + size * 0.22,
            cx, top + size * 0.15
        );

        // Outer contour
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = size * 0.075;
        ctx.stroke(path);

        // Inner color
        ctx.strokeStyle = bodyColor;
        ctx.lineWidth = size * 0.045;
        ctx.stroke(path);
    }

    ctx.restore();

    // Eyes
    switch (variation) {
        case 2: // Rounder eyes
        case 5: // Rounder eyes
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
            // Normal
            eyeRX = 0.060;
            eyeRY = 0.047;
            eyeRotation = 0;
            pupilSize = 0.021;
            pupilOffsetX = 0.012;
            pupilOffsetY = 0.005;
            break;
    }

    if (variation === 5) {
        // Three eyes
        const eyePositions = [
            { side: -1, x: -0.14, y: 0.145 },
            { side: 0, x: 0.00, y: 0.105 },
            { side: 1, x: 0.14, y: 0.145 }
        ];

        for (const eye of eyePositions) {
            const ex = cx + size * eye.x;
            const ey = top + size * eye.y;

            // Eyeball
            ctx.beginPath();
            ctx.ellipse(
                ex, ey,
                size * eyeRX, size * eyeRY,
                -eye.side * eyeRotation,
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
                ex - eye.side * size * pupilOffsetX,
                ey + size * pupilOffsetY,
                size * pupilSize,
                0, Math.PI * 2
            );
            ctx.fillStyle = '#171717';
            ctx.fill();
        }
    } else {
        // Two eyes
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
}

function drawEyes08(ctx, size, cx, top, outlineColor) {
    const eyePaths = [];

    const eyes = [
        { x: -0.105, y: 0.310, side: -1 },
        { x: 0.105, y: 0.310, side: 1 },
        { x: 0.000, y: 0.250, side: 0 } // was 0.205
    ];

    for (const eye of eyes) {
        const ex = cx + size * eye.x;
        const ey = top + size * eye.y;

        const eyePath = new Path2D();

        // Round eye shape
        eyePath.ellipse(
            ex, ey,
            size * 0.043, size * 0.050,
            0, 0, Math.PI * 2
        );

        eyePaths.push(eyePath);

        // White eyeball
        ctx.fillStyle = '#FFFDF5';
        ctx.fill(eyePath);

        // Pupil.
        ctx.beginPath();
        ctx.arc(
            ex - eye.side * size * 0.008,
            ey + size * 0.005,
            size * 0.023,
            0, Math.PI * 2
        );
        ctx.fillStyle = '#171717';
        ctx.fill();
    }

    // Dark eye contours
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;

    for (const eyePath of eyePaths) {
        ctx.stroke(eyePath);
    }
}

function drawEyes09(ctx, size, cx, top, outlineColor, offsetY, variation) {
    const EYE_CENTER_Y = 0.39;
    let eyeSpacing = 0.19;
    let eyeWidth = size * 0.176;
    let eyeHeight = size * 0.184;
    let pupilWidth = size * 0.05625;
    let pupilHeight = size * 0.088;

    const eyeY = top + (size * EYE_CENTER_Y) + offsetY;

    const sides = [];

    switch (variation) {
        case 2:
            eyeSpacing = 0.25;
            sides.push(-1, 1);
            break;
        case 3:
            eyeWidth = size * 0.24;
            eyeHeight = size * 0.24;
            pupilWidth = size * 0.09;
            pupilHeight = size * 0.09;
            sides.push(0);
            break;
        case 4:
            eyeSpacing = 0.25;
            eyeWidth = size * 0.12;
            eyeHeight = size * 0.15;
            pupilWidth = size * 0.05;
            pupilHeight = size * 0.06;
            sides.push(-1, 0, 1);
            break;
        default:
            // 1
            sides.push(-1, 1);
            break;
    }

    const eyeOffsetX = size * eyeSpacing / 2;

    ctx.save();

    ctx.lineWidth = size * 0.018;
    ctx.lineCap = "round";

    for (const side of sides) {
        const eyeX = cx + side * eyeOffsetX;

        // White eyeball
        ctx.beginPath();
        ctx.ellipse(
            eyeX, eyeY,
            eyeWidth / 2, eyeHeight / 2,
            0, 0, Math.PI * 2
        );
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();

        // Outline
        ctx.beginPath();
        ctx.ellipse(
            eyeX, eyeY,
            eyeWidth / 2, eyeHeight / 2,
            0, 0, Math.PI * 2
        );
        ctx.strokeStyle = outlineColor;
        ctx.stroke();

        // Pupil
        ctx.beginPath();
        ctx.ellipse(
            eyeX, eyeY,
            pupilWidth / 2, pupilHeight / 2,
            0, 0, Math.PI * 2
        );
        ctx.fillStyle = "#101820";
        ctx.fill();
    }

    ctx.restore();
}

function drawMouth01(ctx, size, cx, top, variation, offsetY) {
    // Inside
    ctx.beginPath();
    ctx.moveTo(cx - (size * 0.105), top + (size * 0.415) + offsetY);
    ctx.quadraticCurveTo(
        cx, top + (size * 0.37) + offsetY,
        cx + (size * 0.105), top + (size * 0.415) + offsetY
    );
    ctx.quadraticCurveTo(
        cx + (size * 0.115), top + (size * 0.49) + offsetY,
        cx, top + (size * 0.50) + offsetY
    );
    ctx.quadraticCurveTo(
        cx - (size * 0.115), top + (size * 0.49) + offsetY,
        cx - (size * 0.105), top + (size * 0.415) + offsetY
    );
    ctx.closePath();

    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.7)';
    ctx.lineWidth = size * 0.012;
    ctx.stroke();

    function drawTooth(offset, baseY, tipY, width) {
        ctx.beginPath();
        ctx.moveTo(cx + (size * (offset - (width / 2))), top + (size * baseY) + offsetY);
        ctx.lineTo(cx + (size * offset), top + (size * tipY) + offsetY);
        ctx.lineTo(cx + (size * (offset + (width / 2))), top + (size * baseY) + offsetY);
        ctx.closePath();

        ctx.fillStyle = '#fff0d0';
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.65)';
        ctx.lineWidth = size * 0.006;
        ctx.stroke();
    }

    switch (variation) {
        case 2:
            // Upper teeth
            drawTooth(-0.065, 0.410, 0.475, 0.042);
            drawTooth(-0.020, 0.402, 0.435, 0.030);
            drawTooth(0.020, 0.402, 0.435, 0.030);
            drawTooth(0.065, 0.410, 0.475, 0.042);

            // Lower teeth
            drawTooth(-0.035, 0.487, 0.462, 0.032);
            drawTooth(0.035, 0.487, 0.462, 0.032);
            break;
        case 3:
            // Upper teeth
            drawTooth(-0.080, 0.414, 0.448, 0.026);
            drawTooth(-0.040, 0.402, 0.458, 0.028);
            drawTooth(0.000, 0.395, 0.448, 0.030);
            drawTooth(0.040, 0.402, 0.458, 0.028);
            drawTooth(0.080, 0.414, 0.448, 0.026);

            // Lower teeth
            drawTooth(-0.065, 0.483, 0.455, 0.030);
            drawTooth(-0.022, 0.493, 0.462, 0.030);
            drawTooth(0.022, 0.493, 0.462, 0.030);
            drawTooth(0.065, 0.483, 0.455, 0.030);
            break;
        case 4:
            // Upper teeth
            drawTooth(-0.080, 0.414, 0.448, 0.026);
            drawTooth(-0.027, 0.397, 0.452, 0.052);
            drawTooth(0.027, 0.397, 0.452, 0.052);
            drawTooth(0.080, 0.414, 0.448, 0.026);

            // Lower teeth
            drawTooth(-0.075, 0.480, 0.458, 0.028);
            drawTooth(-0.025, 0.493, 0.462, 0.035);
            drawTooth(0.025, 0.493, 0.462, 0.035);
            drawTooth(0.075, 0.480, 0.458, 0.028);
            break;
        case 5:
            // Upper teeth
            drawTooth(-0.080, 0.414, 0.452, 0.025);
            drawTooth(-0.050, 0.407, 0.447, 0.022);
            drawTooth(-0.018, 0.399, 0.456, 0.026);
            drawTooth(0.018, 0.399, 0.446, 0.026);
            drawTooth(0.050, 0.407, 0.456, 0.022);
            drawTooth(0.080, 0.414, 0.450, 0.025);

            // Lower teeth
            drawTooth(-0.075, 0.480, 0.456, 0.025);
            drawTooth(-0.045, 0.489, 0.465, 0.023);
            drawTooth(-0.015, 0.495, 0.458, 0.025);
            drawTooth(0.020, 0.495, 0.466, 0.025);
            drawTooth(0.050, 0.488, 0.457, 0.023);
            drawTooth(0.078, 0.479, 0.460, 0.025);
            break;
        case 6:
            // Upper teeth
            drawTooth(-0.080, 0.414, 0.452, 0.032);
            drawTooth(-0.040, 0.402, 0.452, 0.034);
            drawTooth(0.000, 0.398, 0.454, 0.034);
            drawTooth(0.040, 0.402, 0.452, 0.034);
            drawTooth(0.080, 0.414, 0.452, 0.032);

            // Lower teeth
            drawTooth(-0.065, 0.483, 0.455, 0.034);
            drawTooth(-0.022, 0.494, 0.458, 0.036);
            drawTooth(0.022, 0.494, 0.458, 0.036);
            drawTooth(0.065, 0.483, 0.455, 0.034);
            break;
        default:
            // Upper teeth
            drawTooth(-0.075, 0.414, 0.452, 0.035);
            drawTooth(-0.025, 0.401, 0.450, 0.035);
            drawTooth(0.025, 0.401, 0.450, 0.035);
            drawTooth(0.075, 0.414, 0.452, 0.035);

            // Lower teeth
            drawTooth(-0.055, 0.482, 0.455, 0.038);
            drawTooth(0.000, 0.495, 0.458, 0.038);
            drawTooth(0.055, 0.482, 0.455, 0.038);
            break;
    }
}

function drawMouth02(ctx, size, cx, top, color, variation, offsetY) {
    let controlY = 0.37;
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
    ctx.moveTo(cx - size * 0.095, top + (size * 0.425) + offsetY);
    ctx.quadraticCurveTo(
        cx, top + (size * controlY) + offsetY,
        cx + size * 0.095, top + (size * 0.425) + offsetY
    );

    ctx.strokeStyle = color;
    ctx.lineWidth = size * widthFactor;
    ctx.stroke();
}

function drawMouth03(ctx, size, cx, top, outlineColor, offsetY) {
    // Inside
    const mouthPath = new Path2D();

    mouthPath.moveTo(cx - (size * 0.13), top + (size * 0.415) + offsetY);
    mouthPath.quadraticCurveTo(
        cx, top + (size * 0.365) + offsetY,
        cx + (size * 0.13), top + (size * 0.415) + offsetY
    );
    mouthPath.bezierCurveTo(
        cx + (size * 0.145), top + (size * 0.465) + offsetY,
        cx + (size * 0.105), top + (size * 0.515) + offsetY,
        cx + (size * 0.045), top + (size * 0.525) + offsetY
    );
    mouthPath.quadraticCurveTo(
        cx, top + (size * 0.54) + offsetY,
        cx - (size * 0.045), top + (size * 0.525) + offsetY
    );
    mouthPath.bezierCurveTo(
        cx - (size * 0.105), top + (size * 0.515) + offsetY,
        cx - (size * 0.145), top + (size * 0.465) + offsetY,
        cx - (size * 0.13), top + (size * 0.415) + offsetY
    );
    mouthPath.closePath();

    ctx.fillStyle = '#251313';
    ctx.fill(mouthPath);

    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.stroke(mouthPath);

    function drawMonsterTooth(points) {
        ctx.beginPath();
        ctx.moveTo(cx + (size * points[0][0]), top + (size * points[0][1]) + offsetY);

        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(
                cx + (size * points[i][0]),
                top + (size * points[i][1]) + offsetY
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

function drawMouth04(ctx, size, cx, top, outlineColor, offsetY) {
    // Mouth opening
    const mouthPath = new Path2D();

    mouthPath.moveTo(cx - (size * 0.125), top + (size * 0.425) + offsetY);
    mouthPath.quadraticCurveTo(
        cx - (size * 0.07), top + (size * 0.395) + offsetY,
        cx, top + (size * 0.415) + offsetY
    );
    mouthPath.quadraticCurveTo(
        cx + (size * 0.075), top + (size * 0.395) + offsetY,
        cx + (size * 0.125), top + (size * 0.430) + offsetY
    );
    mouthPath.quadraticCurveTo(
        cx + (size * 0.145), top + (size * 0.475) + offsetY,
        cx + (size * 0.095), top + (size * 0.510) + offsetY
    );
    mouthPath.quadraticCurveTo(
        cx, top + (size * 0.545) + offsetY,
        cx - (size * 0.095), top + (size * 0.510) + offsetY
    );
    mouthPath.quadraticCurveTo(
        cx - (size * 0.145), top + (size * 0.475) + offsetY,
        cx - (size * 0.125), top + (size * 0.425) + offsetY
    );
    mouthPath.closePath();

    ctx.fillStyle = '#251C19';
    ctx.fill(mouthPath);

    function drawMonsterTooth(points) {
        ctx.beginPath();
        ctx.moveTo(cx + (size * points[0][0]), top + (size * points[0][1]) + offsetY);

        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(
                cx + (size * points[i][0]),
                top + (size * points[i][1]) + offsetY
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

function drawMouth05(ctx, size, cx, top, outlineColor, offsetY) {
    const y = top + offsetY;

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

function drawMouth06(ctx, size, cx, top, outlineColor, offsetY, head) {
    // Mouth dimensions and position
    const mouthLeft = -0.125;
    const mouthTop = 0.425;
    const mouthWidth = 0.25;
    const mouthHeight = head ? 0.08 : 0.11;

    // Tooth dimensions
    const toothWidth = 0.05; // was 0.038
    const toothHeight = 0.045; // was 0.035

    // Horizontal tooth positions, relative to the center
    const upperTeeth = [-0.09, -0.03, 0.03, 0.09]; // was [-0.09, -0.03, 0.03, 0.09]
    const lowerTeeth = [-0.06, 0, 0.06]; //was [-0.075, -0.015, 0.045, 0.105]

    const x = cx + size * mouthLeft;
    const y = top + size * mouthTop + offsetY;
    const width = size * mouthWidth;
    const height = size * mouthHeight;

    ctx.save();

    // Mouth opening
    ctx.fillStyle = '#251C19';
    ctx.fillRect(x, y, width, height);

    function drawTooth(centerX, baseY, tipY) {
        ctx.beginPath();

        ctx.moveTo(
            cx + size * (centerX - toothWidth / 2),
            top + size * baseY + offsetY
        );

        ctx.lineTo(
            cx + size * centerX,
            top + size * tipY + offsetY
        );

        ctx.lineTo(
            cx + size * (centerX + toothWidth / 2),
            top + size * baseY + offsetY
        );

        ctx.closePath();

        ctx.fillStyle = '#E8D6B2';
        ctx.fill();

        ctx.strokeStyle = '#59402E';
        ctx.lineWidth = size * 0.004;
        ctx.stroke();
    }

    // Upper teeth
    for (const toothX of upperTeeth) {
        drawTooth(
            toothX,
            mouthTop,
            mouthTop + toothHeight
        );
    }

    // Lower teeth
    for (const toothX of lowerTeeth) {
        drawTooth(
            toothX,
            mouthTop + mouthHeight,
            mouthTop + mouthHeight - toothHeight
        );
    }

    // Mouth outline
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.lineJoin = 'round';
    ctx.strokeRect(x, y, width, height);

    ctx.restore();
}

function drawMouth07(ctx, size, cx, top, color, variation, offsetY) {
    // Mouth
    let halfMouthWidth = size * 0.095;
    const mouthRise = size * 0.0275;
    const mouthY = top + size * 0.46 + offsetY; // was 0.425
    const controlY = mouthY - 2 * mouthRise;
    const lineWidth = size * 0.022;

    // Teeth
    const toothWidth = size * 0.027; // was 0.026
    const toothHeight = size * 0.06; // was 0.055
    const toothBaseOffset = size * 0.015;

    // x-position relative to the half mouth width
    const teeth = [];

    switch (variation) {
        case 2:
            halfMouthWidth = size * 0.12;
            teeth.push({ x: -0.8, w: 0.9, h: 1.0 }, { x: -0.5, w: 0.9, h: 1.0 }, { x: 0.5, w: 0.9, h: 1.0 }, { x: 0.8, w: 0.9, h: 1.0 });
            break;
        case 3:
            halfMouthWidth = size * 0.16;
            teeth.push({ x: -0.8, w: 1.0, h: 1.2 }, { x: -0.5, w: 1.0, h: 1.0 }, { x: 0.5, w: 1.0, h: 1.0 }, { x: 0.8, w: 1.0, h: 1.2 });
            break;
        default:
            teeth.push({ x: -0.72, w: 1.0, h: 1.0 }, { x: 0.72, w: 1.0, h: 1.0 });
            break;
    }

    ctx.save();

    // Mouth
    ctx.beginPath();
    ctx.moveTo(cx - halfMouthWidth, mouthY);
    ctx.quadraticCurveTo(
        cx, controlY,
        cx + halfMouthWidth, mouthY
    );

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";
    ctx.stroke();

    // Clipping
    ctx.beginPath();
    ctx.moveTo(cx - size * 0.5, top);
    ctx.lineTo(cx + size * 0.5, top);
    ctx.lineTo(cx + halfMouthWidth, mouthY);

    ctx.quadraticCurveTo(
        cx, controlY,
        cx - halfMouthWidth, mouthY
    );

    ctx.closePath();
    ctx.clip();

    // Teeth
    ctx.fillStyle = "#FFFFFF";

    for (const tooth of teeth) {
        const x = cx + tooth.x * halfMouthWidth;

        const curveY = mouthY - mouthRise * (1 - tooth.x ** 2);

        const w = toothWidth * tooth.w;
        const h = toothHeight * tooth.h;
        const baseY = curveY + toothBaseOffset;

        ctx.beginPath();
        ctx.moveTo(x - w, baseY);
        ctx.lineTo(x, baseY - h);
        ctx.lineTo(x + w, baseY);
        ctx.closePath();
        ctx.fill();
    }

    ctx.restore();
}

function drawMouth08(ctx, size, cx, top, outlineColor, offsetY, bigTeeth = false) {
    const toothScale = bigTeeth ? 1.25 : 1;

    // Inside
    const mouthPath = new Path2D();

    mouthPath.moveTo(cx - size * 0.14, top + size * 0.425 + offsetY);
    mouthPath.quadraticCurveTo(
        cx, top + size * 0.375 + offsetY,
        cx + size * 0.14, top + size * 0.425 + offsetY
    );
    mouthPath.bezierCurveTo(
        cx + size * 0.155, top + size * 0.465 + offsetY,
        cx + size * 0.115, top + size * 0.525 + offsetY,
        cx + size * 0.045, top + size * 0.525 + offsetY
    );
    mouthPath.quadraticCurveTo(
        cx, top + size * 0.54 + offsetY,
        cx - size * 0.045, top + size * 0.525 + offsetY
    );
    mouthPath.bezierCurveTo(
        cx - size * 0.115, top + size * 0.525 + offsetY,
        cx - size * 0.155, top + size * 0.465 + offsetY,
        cx - size * 0.14, top + size * 0.425 + offsetY
    );
    mouthPath.closePath();

    ctx.fillStyle = '#251313';
    ctx.fill(mouthPath);

    function drawMonsterTooth(points) {
        ctx.beginPath();
        ctx.moveTo(
            cx + size * points[0][0],
            top + size * points[0][1] + offsetY
        );

        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(
                cx + size * points[i][0],
                top + size * points[i][1] + offsetY
            );
        }

        ctx.closePath();
        ctx.fillStyle = '#E8D6B2';
        ctx.fill();

        ctx.strokeStyle = '#59402E';
        ctx.lineWidth = size * 0.006;
        ctx.lineJoin = 'round';
        ctx.stroke();
    }

    // Upper mouth contour
    function upperY(x) {
        return 0.400 + 0.025 * Math.pow(x / 0.14, 2);
    }

    // Lower mouth contour
    function lowerY(x) {
        x = Math.abs(x);

        // Central quadratic curve
        if (x <= 0.045) {
            return 0.525 + 0.0075 * (1 - Math.pow(x / 0.045, 2));
        }

        // Outer Bezier curve
        let min = 0.25;
        let max = 1;

        for (let i = 0; i < 16; i++) {
            const t = (min + max) * 0.5;
            const u = 1 - t;

            const bx =
                u * u * u * 0.14 +
                3 * u * u * t * 0.155 +
                3 * u * t * t * 0.115 +
                t * t * t * 0.045;

            if (bx > x) {
                min = t;
            } else {
                max = t;
            }
        }

        const t = (min + max) * 0.5;
        const u = 1 - t;

        return (
            u * u * u * 0.425 +
            3 * u * u * t * 0.465 +
            3 * u * t * t * 0.525 +
            t * t * t * 0.525
        );
    }

    // Upper teeth: pointing down
    function drawUpperTooth(x, width, length, tipOffset = 0) {
        width *= toothScale;
        length *= toothScale;
        tipOffset *= toothScale;

        const half = width * 0.5;
        const left = x - half;
        const right = x + half;

        const yLeft = upperY(left);
        const yRight = upperY(right);
        const yMiddle = (yLeft + yRight) * 0.5;

        drawMonsterTooth([
            [left, yLeft],
            [right, yRight],
            [x + half * 0.3, yMiddle + length * 0.7],
            [x + tipOffset, yMiddle + length],
            [x - half * 0.3, yMiddle + length * 0.7]
        ]);
    }

    // Lower teeth: pointing up
    function drawLowerTooth(x, width, length, tipOffset = 0) {
        width *= toothScale;
        length *= toothScale;
        tipOffset *= toothScale;

        const half = width * 0.5;
        const left = x - half;
        const right = x + half;

        const yLeft = lowerY(left);
        const yRight = lowerY(right);
        const yMiddle = (yLeft + yRight) * 0.5;

        drawMonsterTooth([
            [left, yLeft],
            [right, yRight],
            [x + half * 0.3, yMiddle - length * 0.7],
            [x + tipOffset, yMiddle - length],
            [x - half * 0.3, yMiddle - length * 0.7]
        ]);
    }

    // Upper teeth
    drawUpperTooth(-0.108, 0.034, 0.045);
    drawUpperTooth(-0.065, 0.036, 0.055, -0.002);
    drawUpperTooth(-0.022, 0.035, 0.049);
    drawUpperTooth(0.023, 0.035, 0.053, 0.002);
    drawUpperTooth(0.070, 0.036, 0.050);
    drawUpperTooth(0.108, 0.034, 0.043);

    // Lower teeth
    drawLowerTooth(-0.090, 0.028, 0.035);
    drawLowerTooth(-0.045, 0.032, 0.047, -0.001);
    drawLowerTooth(0.000, 0.034, 0.050);
    drawLowerTooth(0.045, 0.032, 0.047, 0.001);
    drawLowerTooth(0.090, 0.028, 0.035);

    // Mouth outline
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.stroke(mouthPath);
}

function drawMouth09(ctx, size, cx, top, outlineColor, offsetY) {
    // Tooth dimensions
    const toothLength = size * 0.095;
    const toothWidth = size * 0.035;
    const toothOffset = size * 0.08;

    // Mouth
    const mouthPath = new Path2D();

    mouthPath.moveTo(
        cx - size * 0.135,
        top + size * 0.425 + offsetY
    );
    mouthPath.quadraticCurveTo(
        cx,
        top + size * 0.385 + offsetY,
        cx + size * 0.135,
        top + size * 0.425 + offsetY
    );
    mouthPath.bezierCurveTo(
        cx + size * 0.145,
        top + size * 0.465 + offsetY,
        cx + size * 0.115,
        top + size * 0.505 + offsetY,
        cx + size * 0.045,
        top + size * 0.510 + offsetY
    );
    mouthPath.quadraticCurveTo(
        cx,
        top + size * 0.520 + offsetY,
        cx - size * 0.045,
        top + size * 0.510 + offsetY
    );
    mouthPath.bezierCurveTo(
        cx - size * 0.115,
        top + size * 0.505 + offsetY,
        cx - size * 0.145,
        top + size * 0.465 + offsetY,
        cx - size * 0.135,
        top + size * 0.425 + offsetY
    );
    mouthPath.closePath();

    ctx.fillStyle = '#251313';
    ctx.fill(mouthPath);

    // Lower and side mouth outline
    const lowerOutlinePath = new Path2D();

    lowerOutlinePath.moveTo(
        cx + size * 0.135,
        top + size * 0.425 + offsetY
    );

    lowerOutlinePath.bezierCurveTo(
        cx + size * 0.145,
        top + size * 0.465 + offsetY,
        cx + size * 0.115,
        top + size * 0.505 + offsetY,
        cx + size * 0.045,
        top + size * 0.510 + offsetY
    );

    lowerOutlinePath.quadraticCurveTo(
        cx,
        top + size * 0.520 + offsetY,
        cx - size * 0.045,
        top + size * 0.510 + offsetY
    );

    lowerOutlinePath.bezierCurveTo(
        cx - size * 0.115,
        top + size * 0.505 + offsetY,
        cx - size * 0.145,
        top + size * 0.465 + offsetY,
        cx - size * 0.135,
        top + size * 0.425 + offsetY
    );

    ctx.save();

    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke(lowerOutlinePath);

    ctx.restore();

    // Upper mouth contour
    // Exact height of the original quadratic curve
    function upperMouthY(x) {
        const normalizedX = x / (size * 0.135);

        return top + size * (
            0.405 + 0.020 * normalizedX * normalizedX
        ) + offsetY;
    }

    // Snake fangs
    function drawFang(side) {
        const halfWidth = toothWidth * 0.5;
        const centerX = side * toothOffset;

        // Inner and outer edges of the fang
        const innerX = centerX - side * halfWidth;
        const outerX = centerX + side * halfWidth;

        // Follow the exact upper mouth contour
        const innerY = upperMouthY(innerX);
        const outerY = upperMouthY(outerX);
        const centerY = upperMouthY(centerX);

        // Control point for the exact quadratic curve segment
        const controlY =
            2 * centerY - (innerY + outerY) * 0.5;

        // Slightly inward-pointing tip
        const tipX = centerX - side * toothWidth * 0.12;
        const tipY = centerY + toothLength;

        const fangPath = new Path2D();

        // Start at inner edge
        fangPath.moveTo(
            cx + innerX,
            innerY
        );

        // Upper edge follows the mouth contour exactly
        fangPath.quadraticCurveTo(
            cx + centerX,
            controlY,
            cx + outerX,
            outerY
        );

        // Outer side of fang
        fangPath.bezierCurveTo(
            cx + outerX + side * toothWidth * 0.12,
            centerY + toothLength * 0.28,

            cx + tipX + side * toothWidth * 0.30,
            centerY + toothLength * 0.78,

            cx + tipX,
            tipY
        );

        // Inner side of fang
        fangPath.bezierCurveTo(
            cx + tipX - side * toothWidth * 0.28,
            centerY + toothLength * 0.78,

            cx + innerX - side * toothWidth * 0.10,
            centerY + toothLength * 0.28,

            cx + innerX,
            innerY
        );

        fangPath.closePath();

        ctx.fillStyle = '#E8D6B2';
        ctx.fill(fangPath);

        ctx.strokeStyle = '#59402E';
        ctx.lineWidth = size * 0.006;
        ctx.lineJoin = 'round';
        ctx.stroke(fangPath);
    }

    // Left and right fangs
    drawFang(-1);
    drawFang(1);

    // Upper mouth outline (draw over fangs)
    const upperOutlinePath = new Path2D();

    upperOutlinePath.moveTo(
        cx - size * 0.135,
        top + size * 0.425 + offsetY
    );

    upperOutlinePath.quadraticCurveTo(
        cx,
        top + size * 0.385 + offsetY,
        cx + size * 0.135,
        top + size * 0.425 + offsetY
    );

    ctx.save();

    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.lineCap = 'round';
    ctx.stroke(upperOutlinePath);

    ctx.restore();

    // Forked tongue
    const tonguePath = new Path2D();

    tonguePath.moveTo(
        cx - size * 0.014,
        top + size * 0.445 + offsetY
    );

    tonguePath.bezierCurveTo(
        cx - size * 0.017,
        top + size * 0.510 + offsetY,
        cx - size * 0.025,
        top + size * 0.570 + offsetY,
        cx - size * 0.028,
        top + size * 0.635 + offsetY
    );

    // Left fork
    tonguePath.quadraticCurveTo(
        cx - size * 0.017,
        top + size * 0.620 + offsetY,
        cx - size * 0.008,
        top + size * 0.605 + offsetY
    );

    // Right fork
    tonguePath.quadraticCurveTo(
        cx,
        top + size * 0.620 + offsetY,
        cx + size * 0.008,
        top + size * 0.605 + offsetY
    );

    tonguePath.quadraticCurveTo(
        cx + size * 0.017,
        top + size * 0.620 + offsetY,
        cx + size * 0.028,
        top + size * 0.635 + offsetY
    );

    tonguePath.bezierCurveTo(
        cx + size * 0.025,
        top + size * 0.570 + offsetY,
        cx + size * 0.017,
        top + size * 0.510 + offsetY,
        cx + size * 0.014,
        top + size * 0.445 + offsetY
    );

    tonguePath.closePath();

    ctx.fillStyle = '#D94B62';
    ctx.fill(tonguePath);

    ctx.strokeStyle = '#792D40';
    ctx.lineWidth = size * 0.006;
    ctx.lineJoin = 'round';
    ctx.stroke(tonguePath);

    // Tongue split
    ctx.save();

    ctx.beginPath();
    ctx.moveTo(
        cx,
        top + size * 0.535 + offsetY
    );
    ctx.lineTo(
        cx,
        top + size * 0.603 + offsetY
    );

    ctx.strokeStyle = '#922F49';
    ctx.lineWidth = size * 0.004;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.restore();
}

function drawMouth10(ctx, size, cx, top, outlineColor, variation, offsetY) {
    // Mouth dimensions
    let mouthTopY = 0.405;
    let mouthBottomY = 0.545;
    let mouthTopHalfWidth = 0.115;
    let mouthBottomHalfWidth = 0.155;
    const upperCurve = 0.0225;
    const lowerCurve = 0.050;

    // Upper teeth
    const upperToothWidth = 0.034;
    const upperToothLength = 0.043;

    // Normal lower teeth
    const lowerToothWidth = 0.032;
    const lowerToothLength = 0.043;

    // Large lower teeth
    let bigToothWidth = 0.050;
    let bigToothLength = 0.11;
    const bigToothX = 0.112;
    const bigToothTipOffset = 0.009;

    switch (variation) {
        case 2:
            mouthTopY = 0.415;
            mouthBottomY = 0.535;
            bigToothWidth = 0.04;
            bigToothLength = 0.09;
            break;
        case 3:
            mouthTopY = 0.415;
            mouthBottomY = 0.535;
            mouthTopHalfWidth = 0.115 * 0.9;
            mouthBottomHalfWidth = 0.155 * 0.9;
            bigToothWidth = 0.035;
            bigToothLength = 0.09;
            break;
        default:
            break;
    }

    const mouthPath = new Path2D();

    // Upper contour
    mouthPath.moveTo(
        cx - size * mouthTopHalfWidth,
        top + size * upperY(-mouthTopHalfWidth) + offsetY
    );

    mouthPath.quadraticCurveTo(
        cx,
        top + size * mouthTopY + offsetY,
        cx + size * mouthTopHalfWidth,
        top + size * upperY(mouthTopHalfWidth) + offsetY
    );

    // Right side
    mouthPath.bezierCurveTo(
        cx + size * 0.132,
        top + size * 0.455 + offsetY,
        cx + size * mouthBottomHalfWidth,
        top + size * 0.475 + offsetY,
        cx + size * mouthBottomHalfWidth,
        top + size * lowerY(mouthBottomHalfWidth) + offsetY
    );

    // Bottom contour
    mouthPath.quadraticCurveTo(
        cx,
        top + size * mouthBottomY + offsetY,
        cx - size * mouthBottomHalfWidth,
        top + size * lowerY(-mouthBottomHalfWidth) + offsetY
    );

    // Left side
    mouthPath.bezierCurveTo(
        cx - size * mouthBottomHalfWidth,
        top + size * 0.475 + offsetY,
        cx - size * 0.132,
        top + size * 0.455 + offsetY,
        cx - size * mouthTopHalfWidth,
        top + size * upperY(-mouthTopHalfWidth) + offsetY
    );

    mouthPath.closePath();

    ctx.save();

    ctx.fillStyle = '#251313';
    ctx.fill(mouthPath);

    // Mouth outline
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = size * 0.014;
    ctx.stroke(mouthPath);

    function drawMonsterTooth(points) {
        ctx.beginPath();

        ctx.moveTo(
            cx + size * points[0][0],
            top + size * points[0][1] + offsetY
        );

        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(
                cx + size * points[i][0],
                top + size * points[i][1] + offsetY
            );
        }

        ctx.closePath();

        ctx.fillStyle = '#E8D6B2';
        ctx.fill();

        ctx.strokeStyle = '#59402E';
        ctx.lineWidth = size * 0.006;
        ctx.lineJoin = 'round';
        ctx.stroke();
    }

    // Upper mouth contour
    function upperY(x) {
        const t = x / mouthTopHalfWidth;
        return mouthTopY + upperCurve * 0.5 * (1 + t * t);
    }

    // Lower mouth contour
    function lowerY(x) {
        const t = x / mouthBottomHalfWidth;
        return mouthBottomY - lowerCurve * 0.5 * (1 + t * t);
    }

    // Upper teeth
    function drawUpperTooth(x, width, length, tipOffset = 0) {
        const half = width * 0.5;
        const left = x - half;
        const right = x + half;

        const yLeft = upperY(left);
        const yRight = upperY(right);
        const yMiddle = (yLeft + yRight) * 0.5;

        drawMonsterTooth([
            [left, yLeft],
            [right, yRight],
            [x + half * 0.3, yMiddle + length * 0.7],
            [x + tipOffset, yMiddle + length],
            [x - half * 0.3, yMiddle + length * 0.7]
        ]);
    }

    // Lower teeth
    function drawLowerTooth(x, width, length, tipOffset = 0) {
        const half = width * 0.5;
        const left = x - half;
        const right = x + half;

        const yLeft = lowerY(left);
        const yRight = lowerY(right);
        const yMiddle = (yLeft + yRight) * 0.5;

        drawMonsterTooth([
            [left, yLeft],
            [right, yRight],
            [x + half * 0.3, yMiddle - length * 0.7],
            [x + tipOffset, yMiddle - length],
            [x - half * 0.3, yMiddle - length * 0.7]
        ]);
    }

    // Upper teeth
    drawUpperTooth(-0.075, upperToothWidth, upperToothLength);
    drawUpperTooth(-0.025, upperToothWidth, upperToothLength + 0.006);
    drawUpperTooth(0.025, upperToothWidth, upperToothLength + 0.006);
    drawUpperTooth(0.075, upperToothWidth, upperToothLength);

    // Normal lower teeth
    drawLowerTooth(-0.055, lowerToothWidth, lowerToothLength);
    drawLowerTooth(0.000, lowerToothWidth + 0.002, lowerToothLength + 0.005);
    drawLowerTooth(0.055, lowerToothWidth, lowerToothLength);

    // Large lower fangs
    drawLowerTooth(
        -bigToothX,
        bigToothWidth,
        bigToothLength,
        bigToothTipOffset
    );

    drawLowerTooth(
        bigToothX,
        bigToothWidth,
        bigToothLength,
        -bigToothTipOffset
    );

    // Draw lower mouth outline again, over the teeth
    const lowerOutlinePath = new Path2D();

    lowerOutlinePath.moveTo(
        cx + size * mouthBottomHalfWidth,
        top + size * lowerY(mouthBottomHalfWidth) + offsetY
    );

    lowerOutlinePath.quadraticCurveTo(
        cx,
        top + size * mouthBottomY + offsetY,
        cx - size * mouthBottomHalfWidth,
        top + size * lowerY(-mouthBottomHalfWidth) + offsetY
    );

    ctx.stroke(lowerOutlinePath);

    ctx.restore();
}

export function drawMonster(ctx, xmin, ymin, xmax, ymax, parameters, color1, color2, color3) {
    if (!Array.isArray(parameters)) {
        return;
    }

    if (parameters.length !== 4) {
        return;
    }

    const p1 = Math.min(100, parameters[0]);
    const p2 = Math.min(100, parameters[1]);
    const p3 = Math.min(100, parameters[2]);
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

    const eyeStalks = (p1 >= 10 && p1 <= 14);
    const frogEyes = (p1 >= 16 && p1 <= 19);
    const longLegs = ((p4 & 32) > 0);

    // Variations
    let bodyVariation = ((p4 & 2048) > 0) && !eyeStalks && !frogEyes;
    let headVariation = 3;
    let horns = !eyeStalks && !frogEyes;
    let ears = !eyeStalks && !frogEyes;
    let eyebrows = true;
    let leftHandUp = false;
    let legSize = 1;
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
    if (frogEyes || bodyVariation) {
        legSize = 2;
    }
    if (!bodyVariation && !eyeStalks && (!frogEyes) && longLegs) {
        legSize = 3;
    }
    if ((p4 & 512) > 0) {
        headVariation = 2;
    }
    const head = !bodyVariation && !eyeStalks && !frogEyes && legSize === 1;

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

    // Horns
    if (horns) {
        let variation = 1;
        if ((p4 & 1024) > 0) {
            variation = 2;
        }
        drawHorns01(ctx, size, cx, top, hornColor, outline, lineWidth, variation);
    }

    // Ears
    if (ears) {
        // Scaling must be the same as in drawHead01
        let headScale = 1;
        switch (headVariation) {
            case 2:
                headScale = 0.9;
                break;
            case 3:
                headScale = 0.9;
                break;
            default:
                break;
        }
        if (!head) {
            headScale = 0.9;
        }

        let variation = (p4 & (64 + 128 + 256)) / 64;
        drawEars01(ctx, size, cx, top, headScale, bodyColor, outline, lineWidth, variation);
    }

    // Arms
    let armsOffsetY = 0;
    switch (legSize) {
        case 2:
            armsOffsetY = -size * 0.1;
            break;
        case 3:
            armsOffsetY = -size * 0.1;
            break;
        default:
            break;
    }

    if (bodyVariation) {
        armsOffsetY = -size * 0.1;
    }

    if (rightHandUp) {
        drawLimb(
            cx - (size * 0.19), top + (size * 0.57) + armsOffsetY,
            cx - (size * 0.34), top + (size * 0.52) + armsOffsetY,
            cx - (size * 0.39), top + (size * 0.36) + armsOffsetY,
            bodyColor, 0.065
        );
    } else {
        drawLimb(
            cx - (size * 0.19), top + (size * 0.57) + armsOffsetY,
            cx - (size * 0.34), top + (size * 0.62) + armsOffsetY,
            cx - (size * 0.39), top + (size * 0.78) + armsOffsetY,
            bodyColor, 0.065
        );
    }

    if (leftHandUp) {
        drawLimb(
            cx + (size * 0.19), top + (size * 0.57) + armsOffsetY,
            cx + (size * 0.34), top + (size * 0.52) + armsOffsetY,
            cx + (size * 0.39), top + (size * 0.36) + armsOffsetY,
            bodyColor, 0.065
        );
    } else {
        drawLimb(
            cx + (size * 0.19), top + (size * 0.57) + armsOffsetY,
            cx + (size * 0.34), top + (size * 0.62) + armsOffsetY,
            cx + (size * 0.39), top + (size * 0.78) + armsOffsetY,
            bodyColor, 0.065
        );
    }

    // Hands
    for (const side of [-1, 1]) {
        let hy = top + size * 0.78 + armsOffsetY;
        if ((rightHandUp && side === -1) || (leftHandUp && side === 1)) {
            hy = top + (size * 0.36) + armsOffsetY;
        } else {
            hy = top + (size * 0.78) + armsOffsetY;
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

    // Legs
    let legs_f1 = 0.79;
    let legs_f2 = 0.86;
    switch (legSize) {
        case 2:
            legs_f1 = 0.79 * 0.9;
            legs_f2 = 0.86 * 0.9;
            break;
        case 3:
            legs_f1 = 0.55;
            legs_f2 = 0.75;
            break;
        default:
            break;
    }

    drawLimb(
        cx - (size * 0.105), top + (size * legs_f1),
        cx - (size * 0.13), top + (size * legs_f2),
        cx - (size * 0.16), groundY - (size * 0.055),
        bodyColor, 0.075
    );

    drawLimb(
        cx + (size * 0.105), top + (size * legs_f1),
        cx + (size * 0.13), top + (size * legs_f2),
        cx + (size * 0.16), groundY - (size * 0.055),
        bodyColor, 0.075
    );

    // Feet
    for (const side of [-1, 1]) {
        const fx = cx + (side * size * 0.15);

        ctx.beginPath();
        ctx.moveTo(fx + (side * size * 0.10), groundY - (size * 0.09));
        ctx.bezierCurveTo(
            fx + (side * size * 0.15), groundY - (size * 0.08),
            fx + (side * size * 0.14), groundY - (size * 0.015),
            fx + (side * size * 0.07), groundY
        );
        ctx.bezierCurveTo(
            fx, groundY + (size * 0.005),
            fx - (side * size * 0.13), groundY - (size * 0.005),
            fx - (side * size * 0.12), groundY - (size * 0.055)
        );
        ctx.lineTo(fx - (side * size * 0.075), groundY - (size * 0.10));
        ctx.closePath();

        ctx.fillStyle = bodyColor;
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
    }

    if (eyeStalks) {
        // Eyes on stalks (10, 11, 12, 13, 14)
        drawEyes07(ctx, size, cx, top, bodyColor, outline, p1 - 9);
    }

    // Body
    let bodyOffsetY = 0;
    switch (legSize) {
        case 2:
            bodyOffsetY = -size * 0.1;
            break;
        case 3:
            bodyOffsetY = -size * 0.25;
            break;
        default:
            break;
    }

    if (bodyVariation) {
        drawBodyVariation(ctx, cx, top, size, bodyColor, outline, lineWidth, 0, longLegs ? 0.5 : 0);
    } else if (head) {
        ctx.beginPath();
        ctx.moveTo(cx - (size * 0.18), top + (size * 0.48) + bodyOffsetY);
        ctx.bezierCurveTo(
            cx - (size * 0.29), top + (size * 0.54) + bodyOffsetY,
            cx - (size * 0.28), top + (size * 0.76) + bodyOffsetY,
            cx - (size * 0.21), top + (size * 0.85) + bodyOffsetY
        );
        ctx.bezierCurveTo(
            cx - (size * 0.16), top + (size * 0.91) + bodyOffsetY,
            cx + (size * 0.16), top + (size * 0.91) + bodyOffsetY,
            cx + (size * 0.21), top + (size * 0.85) + bodyOffsetY
        );
        ctx.bezierCurveTo(
            cx + (size * 0.28), top + (size * 0.76) + bodyOffsetY,
            cx + (size * 0.29), top + (size * 0.54) + bodyOffsetY,
            cx + (size * 0.18), top + (size * 0.48) + bodyOffsetY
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
    } else {
        ctx.beginPath();
        ctx.moveTo(cx - (size * 0.13), top + (size * 0.39) + bodyOffsetY);

        ctx.bezierCurveTo(
            cx - (size * 0.26), top + (size * 0.40) + bodyOffsetY,
            cx - (size * 0.30), top + (size * 0.58) + bodyOffsetY,
            cx - (size * 0.22), top + (size * 0.82) + bodyOffsetY
        );

        ctx.bezierCurveTo(
            cx - (size * 0.16), top + (size * 0.92) + bodyOffsetY,
            cx + (size * 0.16), top + (size * 0.92) + bodyOffsetY,
            cx + (size * 0.22), top + (size * 0.82) + bodyOffsetY
        );

        ctx.bezierCurveTo(
            cx + (size * 0.30), top + (size * 0.58) + bodyOffsetY,
            cx + (size * 0.26), top + (size * 0.40) + bodyOffsetY,
            cx + (size * 0.13), top + (size * 0.39) + bodyOffsetY
        );

        ctx.bezierCurveTo(
            cx + (size * 0.08), top + (size * 0.39) + bodyOffsetY,
            cx - (size * 0.08), top + (size * 0.39) + bodyOffsetY,
            cx - (size * 0.13), top + (size * 0.39) + bodyOffsetY
        );

        ctx.closePath();

        ctx.fillStyle = bodyColor;
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
    }

    // Head
    if (head) {
        drawHead01(ctx, size, cx, top, bodyColor, outline, lineWidth, headVariation);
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
        case 14:
            // Eyes on stalks are drawn earlier
            break;
        case 15:
            drawEyes08(ctx, size, cx, top, outline);
            break;
        case 16:
        case 17:
        case 18:
        case 19:
            drawEyes09(ctx, size, cx, top, outline, -size * 0.1, p1 - 15);
            break;
        case 20:
        case 21:
        case 22:
        case 23:
            drawEyes06(ctx, size, cx, top, outline, p1 - 14, eyebrows);
            break;
        default:
            drawEyes01(ctx, size, cx, top, outline);
            if (eyebrows) {
                drawEyebrows01(ctx, size, cx, top, outline);
            }
            break;
    }

    // Mouth
    let mouthOffsetY = 0;
    if (eyeStalks) {
        mouthOffsetY = size * 0.1;
    }
    if (frogEyes) {
        mouthOffsetY = size * 0.05;
    }

    switch (p2) {
        case 1:
            drawMouth02(ctx, size, cx, top, outline, 4, mouthOffsetY);
            break;
        case 2:
            drawMouth02(ctx, size, cx, top, outline, 1, mouthOffsetY);
            break;
        case 3:
            drawMouth03(ctx, size, cx, top, outline, mouthOffsetY);
            break;
        case 4:
            drawMouth04(ctx, size, cx, top, outline, mouthOffsetY);
            break;
        case 5:
        case 6:
            drawMouth02(ctx, size, cx, top, outline, p2 - 3, mouthOffsetY);
            break;
        case 7:
            drawMouth05(ctx, size, cx, top, outline, mouthOffsetY);
            break;
        case 8:
            drawMouth06(ctx, size, cx, top, outline, mouthOffsetY, head);
            break;
        case 9:
        case 10:
        case 11:
            drawMouth07(ctx, size, cx, top, outline, p2 - 8, mouthOffsetY);
            break;
        case 12:
        case 13:
        case 14:
        case 15:
        case 16:
            drawMouth01(ctx, size, cx, top, p2 - 10, mouthOffsetY);
            break;
        case 17:
            drawMouth08(ctx, size, cx, top, outline, mouthOffsetY, false);
            break;
        case 18:
            drawMouth08(ctx, size, cx, top, outline, mouthOffsetY, true);
            break;
        case 19:
            drawMouth09(ctx, size, cx, top, outline, mouthOffsetY);
            break;
        case 20:
        case 21:
        case 22:
            drawMouth10(ctx, size, cx, top, outline, p2 - 19, mouthOffsetY);
            break;
        default:
            drawMouth01(ctx, size, cx, top, 1, mouthOffsetY);
            break;
    }

    ctx.restore();
}

