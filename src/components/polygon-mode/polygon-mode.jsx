import React from 'react';
import PropTypes from 'prop-types';
import messages from '../../lib/messages.js';
import ToolSelectComponent from '../tool-select-base/tool-select-base.jsx';
import styles from './polygon-mode.css';

import polygonIcon from './polygon.svg';

const PolygonModeComponent = props => (
    <div className={styles.wrapper}>
        <ToolSelectComponent
            imgDescriptor={messages.polygon}
            imgSrc={polygonIcon}
            isSelected={props.isSelected}
            onMouseDown={props.onMouseDown}
        />
        <label className={styles.sidesControl} onMouseDown={event => event.stopPropagation()}>
            <span>Sides: {props.sides}</span>
            <input
                aria-label="Polygon sides"
                max="12"
                min="3"
                onChange={props.onChangeSides}
                step="1"
                type="range"
                value={props.sides}
            />
        </label>
    </div>
);

PolygonModeComponent.propTypes = {
    isSelected: PropTypes.bool.isRequired,
    onMouseDown: PropTypes.func.isRequired,
    onChangeSides: PropTypes.func.isRequired,
    sides: PropTypes.number.isRequired
};

export default PolygonModeComponent;
