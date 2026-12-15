import './QRCode.css';

const QRCode = () => {
    return (
        <div className="QR-code-container">
            Scan me to see this portfolio !!!
            <img src={`${import.meta.env.BASE_URL}resources/QRCode.png`} alt="QR code of portfolio"></img>
        </div>
    );
}

export default QRCode;