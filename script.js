/* =========================================================
   किसान साथी 🌾
   Complete JavaScript
   ========================================================= */


/* =========================================================
   1. CROP DATABASE
   ========================================================= */

const crops = {

    wheat: {

        name: "गेहूं",
        emoji: "🌾",

        sowing:
            "अक्टूबर से दिसंबर",

        soil:
            "अच्छी जल निकासी वाली दोमट मिट्टी उपयुक्त होती है।",

        seed:
            "प्रमाणित और स्वस्थ बीज का उपयोग करें।",

        water:
            "गेहूं में फसल की महत्वपूर्ण अवस्थाओं पर सिंचाई जरूरी होती है। पहली सिंचाई विशेष रूप से महत्वपूर्ण होती है।",

        fertilizer:
            "मिट्टी परीक्षण के आधार पर खाद एवं उर्वरक का उपयोग करें।",

        disease:
            "रतुआ और अन्य रोगों की नियमित निगरानी करें।",

        pest:
            "दीमक और अन्य कीटों की निगरानी करें।",

        harvest:
            "दाने पकने की उचित अवस्था में कटाई करें।"
    },


    soybean: {

        name: "सोयाबीन",
        emoji: "🫘",

        sowing:
            "मानसून की शुरुआत और स्थानीय मौसम के अनुसार।",

        soil:
            "अच्छी जल निकासी वाली मिट्टी उपयुक्त है। जलभराव से बचाएं।",

        seed:
            "क्षेत्र के लिए अनुशंसित प्रमाणित बीज का उपयोग करें।",

        water:
            "सोयाबीन में जलभराव नुकसानदायक हो सकता है। बारिश कम होने पर मिट्टी की नमी देखकर सिंचाई करें।",

        fertilizer:
            "मिट्टी परीक्षण के अनुसार उर्वरक दें।",

        disease:
            "पीला मोजेक और पत्ती धब्बा जैसे रोगों की निगरानी करें।",

        pest:
            "तना मक्खी, गर्डल बीटल और पत्ती खाने वाले कीटों की निगरानी करें।",

        harvest:
            "फलियों के पकने की अवस्था में कटाई करें।"
    },


    gram: {

        name: "चना",
        emoji: "🫘",

        sowing:
            "अक्टूबर से नवंबर के बीच।",

        soil:
            "अच्छी जल निकासी वाली दोमट से मध्यम मिट्टी।",

        seed:
            "स्थानीय कृषि अनुशंसा के अनुसार प्रमाणित बीज।",

        water:
            "चना अपेक्षाकृत कम पानी वाली फसल है। अधिक सिंचाई और जलभराव से बचें।",

        fertilizer:
            "मिट्टी परीक्षण के अनुसार उर्वरक दें।",

        disease:
            "उकठा और अन्य रोगों की निगरानी करें।",

        pest:
            "फली छेदक कीट की निगरानी करें।",

        harvest:
            "फलियों के सूखने पर कटाई करें।"
    },


    maize: {

        name: "मक्का",
        emoji: "🌽",

        sowing:
            "क्षेत्र और मौसम के अनुसार।",

        soil:
            "अच्छी जल निकासी वाली उपजाऊ मिट्टी।",

        seed:
            "स्थानीय अनुशंसित किस्म का प्रमाणित बीज।",

        water:
            "फूल और दाना बनने की अवस्था में मिट्टी में पर्याप्त नमी रखें। जलभराव से बचें।",

        fertilizer:
            "मिट्टी परीक्षण के अनुसार उर्वरक दें।",

        disease:
            "पत्ती झुलसा और अन्य रोगों की निगरानी करें।",

        pest:
            "फॉल आर्मीवर्म जैसे कीटों की निगरानी करें।",

        harvest:
            "दाने पकने पर कटाई करें।"
    },


    cotton: {

        name: "कपास",
        emoji: "🧵",

        sowing:
            "स्थानीय मौसम के अनुसार।",

        soil:
            "अच्छी जल निकासी वाली मध्यम से गहरी मिट्टी।",

        seed:
            "क्षेत्र के लिए अनुशंसित प्रमाणित बीज।",

        water:
            "फूल और टिंडा बनने की अवस्था में पानी की कमी से बचें। जलभराव न होने दें।",

        fertilizer:
            "मिट्टी परीक्षण के अनुसार उर्वरक दें।",

        disease:
            "पत्ती धब्बा आदि की निगरानी करें।",

        pest:
            "गुलाबी सुंडी और अन्य कीटों की निगरानी करें।",

        harvest:
            "खुले टिंडों से कपास चुनें।"
    },


    mustard: {

        name: "सरसों",
        emoji: "🌼",

        sowing:
            "अक्टूबर से नवंबर।",

        soil:
            "अच्छी जल निकासी वाली दोमट मिट्टी।",

        seed:
            "स्थानीय अनुशंसित प्रमाणित बीज।",

        water:
            "अत्यधिक पानी से बचें। फूल आने की अवस्था में पानी की कमी न होने दें।",

        fertilizer:
            "मिट्टी परीक्षण के अनुसार उर्वरक दें।",

        disease:
            "सफेद रतुआ और अन्य रोगों की निगरानी करें।",

        pest:
            "माहू जैसे कीटों की निगरानी करें।",

        harvest:
            "फलियों के पकने पर कटाई करें।"
    },


    garlic: {

        name: "लहसुन",
        emoji: "🧄",

        sowing:
            "मुख्यतः अक्टूबर से नवंबर, क्षेत्र और मौसम के अनुसार।",

        soil:
            "भुरभुरी, उपजाऊ और अच्छी जल निकासी वाली मिट्टी उपयुक्त होती है।",

        seed:
            "स्वस्थ और रोगमुक्त कलियों/बीज सामग्री का उपयोग करें।",

        water:
            "लहसुन को हल्की लेकिन नियमित सिंचाई चाहिए। मिट्टी में नमी रखें लेकिन पानी जमा न होने दें।",

        fertilizer:
            "मिट्टी परीक्षण और स्थानीय कृषि अनुशंसा के अनुसार खाद एवं उर्वरक दें।",

        disease:
            "बैंगनी धब्बा और अन्य फफूंद रोगों की निगरानी करें।",

        pest:
            "थ्रिप्स जैसे कीटों की नियमित निगरानी करें।",

        harvest:
            "जब पत्तियां पीली होकर झुकने लगें और गांठें विकसित हो जाएं तब कटाई की तैयारी करें।"
    },


    onion: {

        name: "प्याज",
        emoji: "🧅",

        sowing:
            "क्षेत्र के मौसम और खरीफ/रबी/गर्मी की फसल के अनुसार।",

        soil:
            "अच्छी जल निकासी वाली भुरभुरी दोमट मिट्टी उपयुक्त होती है।",

        seed:
            "स्वस्थ और प्रमाणित बीज/रोपाई सामग्री का उपयोग करें।",

        water:
            "प्याज की जड़ें उथली होती हैं इसलिए हल्की और नियमित सिंचाई जरूरी है। खेत में पानी जमा न होने दें।",

        fertilizer:
            "मिट्टी परीक्षण के आधार पर खाद एवं उर्वरक दें।",

        disease:
            "बैंगनी धब्बा और अन्य रोगों की निगरानी करें।",

        pest:
            "थ्रिप्स और अन्य कीटों की नियमित निगरानी करें।",

        harvest:
            "जब पत्तियां गिरने लगें और कंद परिपक्व हो जाएं तब कटाई करें।"
    }

};



/* =========================================================
   2. LOCATION + WEATHER
   ========================================================= */

let currentLatitude = null;
let currentLongitude = null;

let weatherData = null;


/* Location button */

function getLocation() {

    const status =
        document.getElementById("weatherStatus");

    if (!navigator.geolocation) {

        status.innerHTML =
            "❌ आपके browser में location सुविधा उपलब्ध नहीं है।";

        return;
    }


    status.innerHTML =
        "📍 आपकी location पता की जा रही है...";


    navigator.geolocation.getCurrentPosition(

        function(position) {

            currentLatitude =
                position.coords.latitude;

            currentLongitude =
                position.coords.longitude;


            status.innerHTML =
                "✅ Location मिल गई। मौसम अपडेट हो रहा है...";


            getWeather(
                currentLatitude,
                currentLongitude
            );

        },


        function(error) {

            console.log(error);


            status.innerHTML = `

                ❌ Location की permission नहीं मिली।

                <br><br>

                Browser में location permission
                <b>Allow</b> करें और फिर
                "स्थान अपडेट करें" दबाएं।

            `;

        },

        {
            enableHighAccuracy: true,

            timeout: 10000,

            maximumAge: 300000
        }

    );

}



/* =========================================================
   3. WEATHER API
   Open-Meteo - API key नहीं चाहिए
   ========================================================= */

async function getWeather(lat, lon) {

    try {

        const url =
            `https://api.open-meteo.com/v1/forecast` +

            `?latitude=${lat}` +

            `&longitude=${lon}` +

            `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +

            `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +

            `&timezone=auto`;


        const response =
            await fetch(url);


        if (!response.ok) {

            throw new Error(
                "Weather API error"
            );

        }


        const data =
            await response.json();


        weatherData = data;


        updateCurrentWeather(data);

        updateForecast(data);

        updateFarmingAdvice(data);


        document.getElementById(
            "weatherStatus"
        ).innerHTML =
            "✅ मौसम की जानकारी सफलतापूर्वक अपडेट हो गई।";


    }

    catch (error) {

        console.error(error);


        document.getElementById(
            "weatherStatus"
        ).innerHTML =
            "❌ मौसम की जानकारी प्राप्त नहीं हो सकी। Internet connection check करें।";

    }

}



/* =========================================================
   4. WEATHER CODE
   ========================================================= */

function getWeatherInfo(code) {

    if (code === 0) {

        return {
            icon: "☀️",
            text: "साफ आसमान"
        };

    }


    if (code === 1 ||
        code === 2) {

        return {
            icon: "🌤️",
            text: "आंशिक बादल"
        };

    }


    if (code === 3) {

        return {
            icon: "☁️",
            text: "बादल"
        };

    }


    if (
        code === 45 ||
        code === 48
    ) {

        return {
            icon: "🌫️",
            text: "कोहरा"
        };

    }


    if (
        code >= 51 &&
        code <= 67
    ) {

        return {
            icon: "🌦️",
            text: "हल्की बारिश"
        };

    }


    if (
        code >= 71 &&
        code <= 77
    ) {

        return {
            icon: "❄️",
            text: "बर्फबारी"
        };

    }


    if (
        code >= 80 &&
        code <= 82
    ) {

        return {
            icon: "🌧️",
            text: "बारिश"
        };

    }


    if (
        code >= 95
    ) {

        return {
            icon: "⛈️",
            text: "गरज के साथ बारिश"
        };

    }


    return {

        icon: "🌤️",

        text: "मौसम सामान्य"

    };

}



/* =========================================================
   5. CURRENT WEATHER
   ========================================================= */

function updateCurrentWeather(data) {

    const current =
        data.current;


    const info =
        getWeatherInfo(
            current.weather_code
        );


    document.getElementById(
        "weatherIcon"
    ).innerHTML =
        info.icon;


    document.getElementById(
        "temperature"
    ).innerHTML =
        `${Math.round(
            current.temperature_2m
        )}°C`;


    document.getElementById(
        "weatherDescription"
    ).innerHTML =
        info.text;


    document.getElementById(
        "humidity"
    ).innerHTML =
        `${current.relative_humidity_2m}%`;


    document.getElementById(
        "wind"
    ).innerHTML =
        `${Math.round(
            current.wind_speed_10m
        )} km/h`;


    document.getElementById(
        "rain"
    ).innerHTML =
        `${current.precipitation || 0} mm`;


    document.getElementById(
        "location"
    ).innerHTML =
        `📍 आपकी वर्तमान location`;

}



/* =========================================================
   6. 7 DAY FORECAST
   ========================================================= */

function updateForecast(data) {

    const daily =
        data.daily;


    const forecast =
        document.getElementById(
            "forecast"
        );


    forecast.innerHTML = "";


    for (
        let i = 0;
        i < daily.time.length;
        i++
    ) {

        const date =
            new Date(
                daily.time[i]
            );


        const day =
            date.toLocaleDateString(
                "hi-IN",
                {
                    weekday: "short"
                }
            );


        const info =
            getWeatherInfo(
                daily.weather_code[i]
            );


        forecast.innerHTML += `

            <div class="forecast-card">

                <div class="day">
                    ${day}
                </div>

                <div class="icon">
                    ${info.icon}
                </div>

                <div class="temp">

                    ${Math.round(
                        daily.temperature_2m_max[i]
                    )}°

                    /

                    ${Math.round(
                        daily.temperature_2m_min[i]
                    )}°

                </div>

                <div class="rain">

                    🌧️
                    ${daily.precipitation_probability_max[i] || 0}%

                </div>

            </div>

        `;

    }

}



/* =========================================================
   7. WEATHER BASED FARMING ADVICE
   ========================================================= */

function updateFarmingAdvice(data) {

    const daily =
        data.daily;


    const rain =
        daily.precipitation_probability_max[0] || 0;


    const maxTemp =
        daily.temperature_2m_max[0];


    let advice = "";


    if (rain >= 70) {

        advice =
            "🌧️ आज बारिश की संभावना अधिक है। अनावश्यक सिंचाई से बचें और खेत में जल निकासी की व्यवस्था रखें।";

    }

    else if (maxTemp >= 38) {

        advice =
            "☀️ आज तापमान अधिक रह सकता है। फसल में मिट्टी की नमी बनाए रखें और बहुत तेज गर्मी में छिड़काव करने से बचें।";

    }

    else if (rain >= 40) {

        advice =
            "🌦️ बारिश की मध्यम संभावना है। सिंचाई करने से पहले मौसम की स्थिति जरूर देखें।";

    }

    else {

        advice =
            "🌱 आज मौसम सामान्य है। खेत की मिट्टी की नमी देखकर सिंचाई और अन्य कृषि कार्य करें।";

    }


    document.getElementById(
        "farmingAdvice"
    ).innerHTML =
        advice;

}



/* =========================================================
   8. SMART IRRIGATION
   ========================================================= */

function calculateIrrigation() {

    const crop =
        document.getElementById(
            "irrigationCrop"
        ).value;


    const area =
        parseFloat(
            document.getElementById(
                "fieldArea"
            ).value
        );


    const unit =
        document.getElementById(
            "areaUnit"
        ).value;


    const moisture =
        document.getElementById(
            "soilMoisture"
        ).value;


    const last =
        parseInt(
            document.getElementById(
                "lastIrrigation"
            ).value
        );


    const result =
        document.getElementById(
            "irrigationResult"
        );


    if (!crop) {

        result.innerHTML = `

            <div class="error-message">

                ⚠️ पहले फसल चुनें।

            </div>

        `;

        return;

    }


    if (!area ||
        area <= 0) {

        result.innerHTML = `

            <div class="error-message">

                ⚠️ खेत का सही क्षेत्रफल डालें।

            </div>

        `;

        return;

    }


    let rainProbability = 0;


    if (
        weatherData &&
        weatherData.daily
    ) {

        rainProbability =
            weatherData
            .daily
            .precipitation_probability_max[0] || 0;

    }


    let score = 0;


    /* Soil moisture */

    if (moisture === "कम") {

        score += 3;

    }

    else if (
        moisture === "मध्यम"
    ) {

        score += 1;

    }


    /* Last irrigation */

    if (last >= 7) {

        score += 3;

    }

    else if (last >= 4) {

        score += 2;

    }

    else if (last >= 2) {

        score += 1;

    }


    /* Rain */

    if (rainProbability >= 70) {

        score -= 3;

    }

    else if (
        rainProbability >= 40
    ) {

        score -= 1;

    }


    /* Crop adjustment */

    if (
        crop === "प्याज" ||
        crop === "लहसुन"
    ) {

        score += 1;

    }


    if (
        crop === "चना"
    ) {

        score -= 1;

    }


    let level = "";

    let className = "";

    let advice = "";


    if (score <= 1) {

        level =
            "💧 अभी सिंचाई की जरूरत कम है";

        className =
            "irrigation-low";

        advice =
            "मिट्टी में पर्याप्त नमी हो सकती है। आज सिंचाई रोककर मिट्टी की स्थिति और मौसम पर नजर रखें।";

    }

    else if (score <= 4) {

        level =
            "💧 मध्यम सिंचाई की जरूरत";

        className =
            "irrigation-medium";

        advice =
            "मिट्टी की नमी जांचें। यदि ऊपरी परत सूखी है तो हल्की सिंचाई करने पर विचार करें।";

    }

    else {

        level =
            "💧 सिंचाई की जरूरत अधिक";

        className =
            "irrigation-high";

        advice =
            "मिट्टी की नमी कम और पिछली सिंचाई को काफी समय हो चुका है। फसल की अवस्था देखकर सिंचाई करने पर विचार करें।";

    }


    if (rainProbability >= 70) {

        advice +=
            " लेकिन आज बारिश की संभावना अधिक है, इसलिए सिंचाई टालना बेहतर हो सकता है।";

    }


    result.innerHTML = `

        <div class="irrigation-card">

            <h3>
                🌱 ${crop} के लिए सिंचाई सलाह
            </h3>


            <div class="irrigation-level ${className}">

                ${level}

            </div>


            <p>
                ${advice}
            </p>


            <div class="irrigation-info">


                <div>

                    <small>
                        खेत
                    </small>

                    <strong>
                        ${area} ${unit}
                    </strong>

                </div>


                <div>

                    <small>
                        मिट्टी की नमी
                    </small>

                    <strong>
                        ${moisture}
                    </strong>

                </div>


                <div>

                    <small>
                        बारिश की संभावना
                    </small>

                    <strong>
                        ${rainProbability}%
                    </strong>

                </div>


            </div>


            <p style="
                margin-top:18px;
                font-size:13px;
                color:#777;
            ">

                ⚠️ यह सलाह मौसम और आपके द्वारा
                दी गई जानकारी पर आधारित है।
                अंतिम निर्णय खेत की वास्तविक
                स्थिति देखकर लें।

            </p>

        </div>

    `;

}



/* =========================================================
   9. CROP DETAILS
   ========================================================= */

function showCropDetails() {

    const selected =
        document.getElementById(
            "cropSelect"
        ).value;


    const container =
        document.getElementById(
            "cropDetails"
        );


    if (!selected) {

        container.innerHTML = `

            <div class="empty-box">

                🌾

                <h3>
                    अपनी फसल चुनें
                </h3>

                <p>
                    फसल चुनने के बाद उसकी
                    पूरी जानकारी यहां दिखाई देगी।
                </p>

            </div>

        `;

        return;

    }


    const crop =
        crops[selected];


    container.innerHTML = `

        <div class="crop-info">


            <div class="crop-title">

                <div class="emoji">

                    ${crop.emoji}

                </div>


                <div>

                    <h3>
                        ${crop.name}
                    </h3>

                    <p>
                        खेती की जरूरी जानकारी
                    </p>

                </div>

            </div>


            <div class="crop-grid">


                <div class="crop-detail-card">

                    <h4>
                        📅 बुवाई का समय
                    </h4>

                    <p>
                        ${crop.sowing}
                    </p>

                </div>


                <div class="crop-detail-card">

                    <h4>
                        🌍 मिट्टी
                    </h4>

                    <p>
                        ${crop.soil}
                    </p>

                </div>


                <div class="crop-detail-card">

                    <h4>
                        🌱 बीज
                    </h4>

                    <p>
                        ${crop.seed}
                    </p>

                </div>


                <div class="crop-detail-card">

                    <h4>
                        💧 पानी / सिंचाई
                    </h4>

                    <p>
                        ${crop.water}
                    </p>

                </div>


                <div class="crop-detail-card">

                    <h4>
                        🧪 खाद एवं उर्वरक
                    </h4>

                    <p>
                        ${crop.fertilizer}
                    </p>

                </div>


                <div class="crop-detail-card">

                    <h4>
                        🦠 सामान्य रोग
                    </h4>

                    <p>
                        ${crop.disease}
                    </p>

                </div>


                <div class="crop-detail-card">

                    <h4>
                        🐛 कीट
                    </h4>

                    <p>
                        ${crop.pest}
                    </p>

                </div>


                <div class="crop-detail-card">

                    <h4>
                        🌾 कटाई
                    </h4>

                    <p>
                        ${crop.harvest}
                    </p>

                </div>

            </div>

        </div>

    `;

}



/* =========================================================
   10. AGRICULTURE ADVICE
   ========================================================= */

const adviceData = {

    irrigation: {

        title:
            "💧 सिंचाई की जानकारी",

        content: `

            <h3>
                💧 फसल को कितना पानी चाहिए?
            </h3>

            <p>
                हर फसल की पानी की जरूरत अलग होती है।
                सिंचाई का निर्णय मिट्टी की नमी,
                मौसम, फसल की अवस्था और बारिश को
                ध्यान में रखकर लेना चाहिए।
            </p>

            <ul>

                <li>
                    🌾 गेहूं — महत्वपूर्ण अवस्थाओं
                    में सिंचाई जरूरी होती है।
                </li>

                <li>
                    🫘 सोयाबीन — जलभराव से बचाएं।
                </li>

                <li>
                    🧅 प्याज — हल्की और नियमित
                    सिंचाई आवश्यक होती है।
                </li>

                <li>
                    🧄 लहसुन — मिट्टी में नमी रखें,
                    लेकिन पानी जमा न होने दें।
                </li>

                <li>
                    🌽 मक्का — फूल और दाना बनने
                    की अवस्था में नमी महत्वपूर्ण है।
                </li>

                <li>
                    🫘 चना — अधिक सिंचाई से बचें।
                </li>

            </ul>

            <div class="warning-box">

                ⚠️ बहुत ज्यादा पानी देने से
                जड़ों में समस्या, रोग और
                फसल को नुकसान हो सकता है।

            </div>

        `
    },


    fertilizer: {

        title:
            "🧪 खाद एवं उर्वरक",

        content: `

            <h3>
                🧪 खाद कैसे दें?
            </h3>

            <p>
                उर्वरक की मात्रा मिट्टी परीक्षण
                और फसल की जरूरत के आधार पर
                तय करना बेहतर होता है।
            </p>

            <ul>

                <li>
                    🌱 पहले मिट्टी परीक्षण करवाएं।
                </li>

                <li>
                    🧪 फसल के अनुसार पोषक तत्वों
                    की जरूरत तय करें।
                </li>

                <li>
                    💧 खाद डालने के बाद
                    मिट्टी की नमी बनाए रखें।
                </li>

                <li>
                    👨‍🌾 स्थानीय कृषि विशेषज्ञ की
                    अनुशंसा को प्राथमिकता दें।
                </li>

            </ul>

        `
    },


    pest: {

        title:
            "🐛 कीट एवं रोग",

        content: `

            <h3>
                🔍 फसल की नियमित जांच करें
            </h3>

            <p>
                खेत में जाकर पत्तियों, तने,
                फूल और फलों की नियमित जांच करें।
            </p>

            <ul>

                <li>
                    🔍 पत्तियों पर धब्बे देखें।
                </li>

                <li>
                    🐛 पत्तियों में छेद देखें।
                </li>

                <li>
                    🌱 पौधों के मुरझाने पर
                    जड़ों और तने की जांच करें।
                </li>

                <li>
                    📸 समस्या स्पष्ट न हो तो
                    साफ फोटो लेकर कृषि विशेषज्ञ
                    से पहचान करवाएं।
                </li>

            </ul>

        `
    },


    rain: {

        title:
            "🌧️ बारिश के समय सावधानी",

        content: `

            <h3>
                🌧️ बारिश आने पर क्या करें?
            </h3>

            <ul>

                <li>
                    💧 बारिश से पहले अनावश्यक
                    सिंचाई न करें।
                </li>

                <li>
                    🧪 मौसम देखकर ही
                    छिड़काव की योजना बनाएं।
                </li>

                <li>
                    🌊 खेत में पानी जमा होने पर
                    निकासी की व्यवस्था करें।
                </li>

                <li>
                    🌾 तेज हवा और बारिश के बाद
                    फसल का निरीक्षण करें।
                </li>

            </ul>

        `
    }

};



function showAdvice(type) {

    const box =
        document.getElementById(
            "adviceDetails"
        );


    const advice =
        adviceData[type];


    box.innerHTML = `

        <div class="advice-detail-inner">

            <h2>
                ${advice.title}
            </h2>

            ${advice.content}

        </div>

    `;


    box.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}



/* =========================================================
   11. MANDI PRICE
   =========================================================

   अभी DEMO fallback है।

   Real सरकारी data के लिए:
   data.gov.in API key यहां डालनी होगी।

   ========================================================= */

const DATA_GOV_API_KEY =
    "PASTE_YOUR_DATA_GOV_API_KEY_HERE";


async function loadMandiPrices() {

    const crop =
        document.getElementById(
            "mandiCrop"
        ).value;


    const mandi =
        document.getElementById(
            "mandiName"
        ).value.trim();


    const status =
        document.getElementById(
            "mandiStatus"
        );


    const results =
        document.getElementById(
            "mandiResults"
        );


    status.innerHTML =
        "🔄 मंडी भाव खोजे जा रहे हैं...";


    results.innerHTML = "";


    /*
       API key नहीं है तो अभी demo
       message दिखाएंगे।

       गलत/fake mandi price दिखाने
       के बजाय साफ बताएंगे कि API
       connect करनी बाकी है।
    */


    if (
        !DATA_GOV_API_KEY ||
        DATA_GOV_API_KEY ===
        "PASTE_YOUR_DATA_GOV_API_KEY_HERE"
    ) {

        status.innerHTML =
            "⚠️ Live मंडी भाव के लिए data.gov.in API key डालनी होगी।";


        results.innerHTML = `

            <div class="empty-box">

                💰

                <h3>
                    ${crop} का मंडी भाव
                </h3>

                <p>

                    ${
                        mandi
                        ? mandi
                        : "चुनी हुई मंडी"
                    }

                    का live भाव दिखाने के लिए
                    सरकारी API connect करनी होगी।

                </p>

                <p style="
                    margin-top:10px;
                    font-size:13px;
                ">

                    API key मिलने के बाद यहां
                    न्यूनतम, अधिकतम और मॉडल भाव
                    अपने आप दिखाई देंगे।

                </p>

            </div>

        `;

        return;

    }


    /*
       data.gov.in API
       यहां से actual request जाएगी।
    */


    try {

        const apiUrl =
            "https://api.data.gov.in/resource/" +
            "9ef84268-d588-465a-a308-a864a43d0070" +
            "?api-key=" +
            DATA_GOV_API_KEY +
            "&format=json" +
            "&limit=100";


        const response =
            await fetch(apiUrl);


        if (!response.ok) {

            throw new Error(
                "Mandi API request failed"
            );

        }


        const data =
            await response.json();


        let records =
            data.records || [];


        /*
           Crop filter
        */

        records =
            records.filter(
                item => {

                    const commodity =
                        String(
                            item.commodity ||
                            item.Commodity ||
                            ""
                        ).toLowerCase();


                    return commodity.includes(
                        crop.toLowerCase()
                    );

                }
            );


        /*
           Mandi filter
        */

        if (mandi) {

            records =
                records.filter(
                    item => {

                        const market =
                            String(
                                item.market ||
                                item.Market ||
                                ""
                            ).toLowerCase();


                        return market.includes(
                            mandi.toLowerCase()
                        );

                    }
                );

        }


        if (records.length === 0) {

            status.innerHTML =
                "ℹ️ इस फसल/मंडी के लिए data नहीं मिला।";


            results.innerHTML = `

                <div class="empty-box">

                    🔎

                    <h3>
                        मंडी भाव नहीं मिला
                    </h3>

                    <p>
                        दूसरी मंडी का नाम डालकर
                        फिर कोशिश करें।
                    </p>

                </div>

            `;

            return;

        }


        status.innerHTML =
            `✅ ${records.length} मंडी रिकॉर्ड मिले।`;


        let html = `

            <div class="mandi-table-wrapper">

                <table class="mandi-table">

                    <thead>

                        <tr>

                            <th>
                                फसल
                            </th>

                            <th>
                                मंडी
                            </th>

                            <th>
                                न्यूनतम
                            </th>

                            <th>
                                अधिकतम
                            </th>

                            <th>
                                मॉडल भाव
                            </th>

                        </tr>

                    </thead>

                    <tbody>

        `;


        records
            .slice(0, 20)
            .forEach(
                item => {

                    const commodity =
                        item.commodity ||
                        item.Commodity ||
                        crop;


                    const market =
                        item.market ||
                        item.Market ||
                        "-";


                    const min =
                        item.min_price ||
                        item.Min_Price ||
                        "-";


                    const max =
                        item.max_price ||
                        item.Max_Price ||
                        "-";


                    const modal =
                        item.modal_price ||
                        item.Modal_Price ||
                        "-";


                    html += `

                        <tr>

                            <td>
                                ${commodity}
                            </td>

                            <td>
                                ${market}
                            </td>

                            <td class="price">
                                ₹${min}
                            </td>

                            <td class="price">
                                ₹${max}
                            </td>

                            <td class="price">
                                ₹${modal}
                            </td>

                        </tr>

                    `;

                }
            );


        html += `

                    </tbody>

                </table>

            </div>

        `;


        results.innerHTML =
            html;

    }

    catch (error) {

        console.error(error);


        status.innerHTML =
            "❌ मंडी भाव प्राप्त नहीं हो सका।";


        results.innerHTML = `

            <div class="error-message">

                ❌ API से data प्राप्त करने में
                समस्या हुई।

            </div>

        `;

    }

}



/* =========================================================
   12. FARM DATA SAVE
   ========================================================= */

function saveFarmData() {

    const name =
        document.getElementById(
            "farmerName"
        ).value.trim();


    const area =
        document.getElementById(
            "farmArea"
        ).value;


    const unit =
        document.getElementById(
            "farmUnit"
        ).value;


    const crop =
        document.getElementById(
            "farmCrop"
        ).value;


    const sowingDate =
        document.getElementById(
            "sowingDate"
        ).value;


    const expense =
        document.getElementById(
            "expense"
        ).value;


    const saved =
        document.getElementById(
            "farmSaved"
        );


    if (!name) {

        saved.innerHTML = `

            <div class="error-message">

                ⚠️ किसान का नाम डालें।

            </div>

        `;

        return;

    }


    if (!area) {

        saved.innerHTML = `

            <div class="error-message">

                ⚠️ खेत का क्षेत्रफल डालें।

            </div>

        `;

        return;

    }


    if (!crop) {

        saved.innerHTML = `

            <div class="error-message">

                ⚠️ मुख्य फसल चुनें।

            </div>

        `;

        return;

    }


    const farmData = {

        name: name,

        area: area,

        unit: unit,

        crop: crop,

        sowingDate: sowingDate,

        expense: expense,

        savedAt:
            new Date().toISOString()

    };


    localStorage.setItem(
        "kisanSaathiFarmData",
        JSON.stringify(farmData)
    );


    saved.innerHTML = `

        <div class="success-message">

            ✅ ${name} जी, आपकी खेती की
            जानकारी सफलतापूर्वक सेव हो गई।

            <br>

            🌱 मुख्य फसल:
            <b>${crop}</b>

            <br>

            📐 क्षेत्रफल:
            <b>${area} ${unit}</b>

        </div>

    `;

}



/* =========================================================
   13. LOAD SAVED FARM DATA
   ========================================================= */

function loadSavedFarmData() {

    const saved =
        localStorage.getItem(
            "kisanSaathiFarmData"
        );


    if (!saved) {

        return;

    }


    try {

        const data =
            JSON.parse(saved);


        document.getElementById(
            "farmerName"
        ).value =
            data.name || "";


        document.getElementById(
            "farmArea"
        ).value =
            data.area || "";


        document.getElementById(
            "farmUnit"
        ).value =
            data.unit || "एकड़";


        document.getElementById(
            "farmCrop"
        ).value =
            data.crop || "";


        document.getElementById(
            "sowingDate"
        ).value =
            data.sowingDate || "";


        document.getElementById(
            "expense"
        ).value =
            data.expense || "";

    }

    catch (error) {

        console.log(
            "Saved data read error",
            error
        );

    }

}



/* =========================================================
   14. PAGE LOAD
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadSavedFarmData();

    }
);