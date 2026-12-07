import paper from '@scratch/paper';
import Modes from '../../lib/modes';
import RectTool from './rect-tool';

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
        const squareDimensions = new paper.Size(
            Math.max(Math.abs(event.point.x - event.downPoint.x), Math.abs(event.point.y - event.downPoint.y)),
            Math.max(Math.abs(event.point.x - event.downPoint.x), Math.abs(event.point.y - event.downPoint.y))
        );
        if (event.modifiers.shift) rect.size = squareDimensions;
        if (event.modifiers.alt) rect.center = event.downPoint;
        else if (event.modifiers.shift) rect.center = event.downPoint.add(
            event.point.subtract(event.downPoint).normalize(squareDimensions.width / 2)
        );
        const radius = Math.min(
            RoundedRectTool.DEFAULT_RADIUS,
            Math.abs(rect.width) / 2,
            Math.abs(rect.height) / 2
        );
        this.rect = new paper.Path.RoundRectangle(rect, new paper.Size(radius, radius));
        if (!event.modifiers.alt && !event.modifiers.shift) {
            this.rect.position = event.downPoint.add(event.point.subtract(event.downPoint).multiply(0.5));
        }
        const {styleShape} = require('../style-path');
        styleShape(this.rect, this.colorState);
    }
}

export default RoundedRectTool;
