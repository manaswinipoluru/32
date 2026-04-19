def get_response(user_input):
    user_input = user_input.lower()

    if "hello" in user_input:
        return "Hello! I can help you with CO2 emission predictions."

    elif "co2" in user_input:
        return "CO2 emission depends on fuel consumption and engine size."

    elif "predict" in user_input:
        return "Go to the prediction form and enter vehicle details."

    elif "fuel" in user_input:
        return "Higher fuel consumption → higher CO2 emissions."

    elif "bye" in user_input:
        return "Goodbye! Have a nice day 😊"

    else:
        return "Sorry, I didn’t understand. Ask about CO2 or prediction."