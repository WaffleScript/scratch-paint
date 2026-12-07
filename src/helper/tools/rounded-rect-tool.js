import RectTool from './rect-tool';
import paper from '@scratch/paper';
import Modes from '../../lib/modes';
import {styleShape} from '../style-path';
import {getSquareDimensions} from '../math';

/**
 * Rounded rectangle drawing tool. Shares rectangle selection, resize and nudge
 * behavior while creating a true Paper.js rounded-rectangle path.
 */
class RoundedRectTool extends RectTool {
    static get DEFAULT_RADIUS () {
        return 12;
    }
    constructor (
        setSelectedItems,
        clearSelectedItems,
        setCursor,
        onUpdateImage,
        cornerRadius = RoundedRectTool.DEFAULT_RADIUS
    ) {
        super(setSelectedItems, clearSelectedItems, setCursor, onUpdateImage, Modes.ROUNDED_RECT);
        this.setCornerRadius(cornerRadius);
    }
    setCornerRadius (radius) {
        this.cornerRadius = Math.max(0, Number(radius) || 0);
    }
    handleMouseDrag (event) {
        if (event.event.button > 0 || !this.active) return;
        if (this.isBoundingBoxMode) {
            this.boundingBoxTool.onMouseDrag(event);
            return;
        }
        if (this.rect) this.rect.remove();
        const rect = new paper.Rectangle(event.downPoint, event.point);
        const squareDimensions = getSquareDimensions(event.downPoint, event.point);
        if (event.modifiers.shift) rect.size = squareDimensions.size.abs();
        if (event.modifiers.alt) {
            rect.center = event.downPoint;
        } else if (event.modifiers.shift) {
            rect.center = squareDimensions.position;
        }
        const radius = Math.min(this.cornerRadius, Math.abs(rect.width) / 2, Math.abs(rect.height) / 2);
        this.rect = new paper.Path.RoundRectangle(rect, new paper.Size(radius, radius));
        styleShape(this.rect, this.colorState);
    }
}

export default RoundedRectTool;
