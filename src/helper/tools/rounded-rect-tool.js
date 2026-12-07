import paper from '@scratch/paper';
import Modes from '../../lib/modes';
import RectTool from './rect-tool';
import {styleShape} from '../style-path';
import {getSquareDimensions} from '../math';

/**
 * Rounded rectangle drawing tool. Uses the same selection, resize, undo and
 * keyboard behavior as the regular rectangle tool.
 */
class RoundedRectTool extends RectTool {
    static get DEFAULT_RADIUS () {
        return 12;
    }
    constructor (setSelectedItems, clearSelectedItems, setCursor, onUpdateImage) {
        super(setSelectedItems, clearSelectedItems, setCursor, onUpdateImage, Modes.ROUNDED_RECT);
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
        const radius = Math.min(
            RoundedRectTool.DEFAULT_RADIUS,
            Math.abs(rect.width) / 2,
            Math.abs(rect.height) / 2
        );
        this.rect = new paper.Path.RoundRectangle(rect, new paper.Size(radius, radius));
        if (event.modifiers.alt) this.rect.position = event.downPoint;
        else if (event.modifiers.shift) this.rect.position = squareDimensions.position;
        else this.rect.position = event.downPoint.add(
            event.point.subtract(event.downPoint).multiply(0.5)
        );
        styleShape(this.rect, this.colorState);
    }
}

export default RoundedRectTool;
