import '../Globo/Globo.css';

const Globo = ({ color, top, left }) => {
    return (
        <div 
            className={`target-globo ${color}`}
            style={{ top: top, left: left }}
        >
            <div className="pop-brillo"></div>
            <div className="pop-nudo"></div>
            <div className="pop-hilo"></div>
        </div>
    );
};

export {Globo};
