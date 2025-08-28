function categorizeTemperature(temp) {
    if (temp < 19) {
        return "Cold";
    } else if (temp >= 20 && temp <= 28) {
        return "Warm";
    } else if (temp > 28) {
        return "Hot";
    } else {
        return "Uncategorized";
    }
}

const t = parseFloat(prompt("Enter temperature in degree Celsius:"));
console.log("Temperature category:", categorizeTemperature(t));
