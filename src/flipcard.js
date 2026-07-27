import { useEffect, useState } from "react";
import "./Clock.css";

const FlipCard = ({ value }) => {

    const [current, setCurrent] = useState(value);
    const [previous, setPrevious] = useState(value);

    const [topFlip, setTopFlip] = useState(false);
    const [bottomFlip, setBottomFlip] = useState(false);

    useEffect(() => {

        if (value === current) return;

        setPrevious(current);

        // Start top flip
        setTopFlip(true);

        const topTimer = setTimeout(() => {

            // Change digit after top closes
            setCurrent(value);

            setTopFlip(false);

            // Start bottom flip
            setBottomFlip(true);

        }, 300);

        const bottomTimer = setTimeout(() => {

            setBottomFlip(false);

        }, 600);

        return () => {
            clearTimeout(topTimer);
            clearTimeout(bottomTimer);
        };

    }, [value, current]);

    return (

        <div className="flip-card">

            {/* Static Top */}
            <div className="card-top">
                <span>{topFlip ? previous : current}</span>
            </div>

            {/* Static Bottom */}
            <div className="card-bottom">
                <span>{current}</span>
            </div>

            {/* Top Animation */}
            {topFlip && (
                <div className="flip-top play">
                    <span>{previous}</span>
                </div>
            )}

            {/* Bottom Animation */}
            {bottomFlip && (
                <div className="flip-bottom play">
                    <span>{current}</span>
                </div>
            )}

        </div>

    );

};

export default FlipCard;