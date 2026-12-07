import React from 'react';
import PropTypes from 'prop-types';
import messages from '../../lib/messages.js';
import ToolSelectComponent from '../tool-select-base/tool-select-base.jsx';
import styles from './rounded-rect-mode.css';

import roundedRectIcon from './rounded-rectangle.svg';

const RoundedRectModeComponent = props => (
    <div className={styles.wrapper}>
        <ToolSelectComponent
            imgDescriptor={messages.roundedRect}
            imgSrc={roundedRectIcon}
            isSelected={props.isSelected}
            onMouseDown={props.onMouseDown}
        />
        <label className={styles.radiusControl} onMouseDown={event => event.stopPropagation()}>
            <span>Corner radius: {props.cornerRadius}px</span>
            <input
                aria-label="Corner radius"
                max="100"
                min="0"
                onChange={props.onChangeCornerRadius}
                type="range"
                value={props.cornerRadius}
            />
        </label>
    </div>
);

RoundedRectModeComponent.propTypes = {
    isSelected: PropTypes.bool.isRequired,
    onMouseDown: PropTypes.func.isRequired,
    onChangeCornerRadius: PropTypes.func.isRequired,
    cornerRadius: PropTypes.number.isRequired
};

export default RoundedRectModeComponent;
