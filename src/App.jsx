import { useState } from "react";
import country from "./api/country.json";
import { getCurrenyConverter } from "./api/currency";
import "./App.css";

export const App = () => {
    const [amount, setAmount] = useState(0);
    const [fromCurrency, setFromCurrency] = useState("USD");
    const [toCurency, setToCurrency] = useState("INR");
    const [convertedAmount, setConvertedAmount] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleConvertCurrency = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await getCurrenyConverter(
                fromCurrency,
                toCurency,
                amount,
            );
            console.log(res.data.conversion_result);
            setLoading(false);
            setConvertedAmount(res.data.conversion_result);
        } catch (error) {
            console.log(error);
            setError(error.message);
        }
    };

    return (
        <>
            <section>
                <h1>Currency Converter</h1>
                <hr />
                <div>
                    <label htmlFor="amount">Amount</label>
                    <input
                        type="number"
                        name="amount"
                        id="amount"
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                    />
                </div>
                <div>
                    <div>
                        <label htmlFor="fromCurrency">From</label>
                        <select
                            name="fromCurrency"
                            id="fromCurrency"
                            value={fromCurrency}
                            onChange={(event) =>
                                setFromCurrency(event.target.value)
                            }
                        >
                            {country.map((curCountry, index) => {
                                return (
                                    <option value={curCountry} key={index}>
                                        {curCountry}
                                    </option>
                                );
                            })}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="toCurrency">To</label>
                        <select
                            name="toCurrency"
                            id="toCurrency"
                            value={toCurency}
                            onChange={(event) => {
                                setToCurrency(event.target.value);
                            }}
                        >
                            {country.map((curCountry, index) => {
                                return (
                                    <option value={curCountry} key={index}>
                                        {curCountry}
                                    </option>
                                );
                            })}
                        </select>
                    </div>
                </div>
                <button
                    disabled={loading || amount <= 0}
                    onClick={handleConvertCurrency}
                >
                    {loading ? "Converting..." : "Convert"}
                </button>
                <hr />
                {convertedAmount && (
                    <div>
                        <h2>
                            {`${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurency}`}
                        </h2>
                    </div>
                )}
                {error && <p>{error}</p>}
            </section>
        </>
    );
};
