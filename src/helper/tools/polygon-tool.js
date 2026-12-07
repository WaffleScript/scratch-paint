import paper from '@scratch/paper';
import RectTool from './rect-tool';
import Modes from '../../lib/modes';
import {styleShape} from '../style-path';

/**
 * Draws editable regular polygons with a configurable number of sides.
 */
class PolygonTool extends RectTool {
    static get DEFAULT_SIDES () {
        return 5;
    }
    constructor (setSelectedItems, clearSelectedItems, setCursor, onUpdateImage, sides = PolygonTool.DEFAULT_SIDES) {
        super(setSelectedItems, clearSelectedItems, setCursor, onUpdateImage, Modes.POLYGON);
        this.setSides(sides);
    }
    setSides (sides) {
        this.sides = Math.max(3, Math.min(12, Math.round(Number(sides) || PolygonTool.DEFAULT_SIDES)));
    }
    handleMouseDrag (event) {
        if (event.event.button > 0 || !this.active) return;
        if (this.isBoundingBoxMode) {
            this.boundingBoxTool.onMouseDrag(event);
            return;
        }
        if (this.rect) this.rect.remove();
        const center = event.downPoint.add(event.point).divide(2);
        const radius = center.getDistance(event.point);
        this.rect = new paper.Path.RegularPolygon(center, this.sides, radius);
        styleShape(this.rect, this.colorState);
    }
}

export default PolygonTool;
