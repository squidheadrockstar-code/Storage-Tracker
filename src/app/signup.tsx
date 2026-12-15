import Button from "@/components/button";
import { AppText, BoldText } from "@/components/text";
import TextBox from "@/components/textbox";
import colors from "@/util/colors";
import { AuthContext } from "@/util/context";
import { checkUniqueUsername, newUser } from "@/util/database";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [usernameConfirm, setUsernameConfirm] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");

    const [errors, setErrors] = useState<string[]>([]);
    const [submitting, setSubmitting] = useState(false);

    const context = useContext(AuthContext);

    // Validation rules
    const usernameRegex = /^[a-zA-Z0-9]{3,}$/;

    const passwordRegex =
        /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])\S{6,20}$/;

    // Derived validation
    const validUsername = usernameRegex.test(username);
    const validPassword = passwordRegex.test(password);

    const validUsernameConfirm =
        usernameConfirm.length > 0 && usernameConfirm === username;

    const validPasswordConfirm =
        passwordConfirm.length > 0 && passwordConfirm === password;

    // Validation functions for TextBoxes
    function usernameIsValid(text: string) {
        return usernameRegex.test(text);
    }

    function passwordIsValid(text: string) {
        return passwordRegex.test(text);
    }

    function confirmUsernameIsValid(text: string) {
        return text === username;
    }

    function confirmPasswordIsValid(text: string) {
        return text === password;
    }

    // Check all fields and return errors
    function check() {
        const currentErrors: string[] = [];

        if (!username) {
            currentErrors.push("Username is required.");
        } else if (!validUsername) {
            currentErrors.push(
                "Invalid Username: Username must contain at least 3 alphanumeric characters."
            );
        }

        if (!password) {
            currentErrors.push("Password is required.");
        } else if (!validPassword) {
            currentErrors.push(
                "Invalid Password: Password must be 6-20 characters and contain an uppercase letter, lowercase letter, number, and symbol."
            );
        }

        if (!usernameConfirm) {
            currentErrors.push("Please confirm your username.");
        } else if (!validUsernameConfirm) {
            currentErrors.push(
                "Username and Confirm Username don't match."
            );
        }

        if (!passwordConfirm) {
            currentErrors.push("Please confirm your password.");
        } else if (!validPasswordConfirm) {
            currentErrors.push(
                "Password and Confirm Password don't match."
            );
        }

        return currentErrors;
    }

    async function onSubmit() {
        const currentErrors = check();
        setErrors(currentErrors);

        if (currentErrors.length > 0) {
            return;
        }

        setSubmitting(true);

        try {
            const unique = await checkUniqueUsername(username);

            if (unique && context) {
                console.log("success"); //                                             TODO: ADD CONTEXT, CREATE USER IN DATABASE
                const newUserID = Math.round(Math.random() * 10000)
                try {
                    const status = await newUser(newUserID, username, password)
                    if (status < 200 || status >= 300) {
                        throw new Error('Bad Status Code ' + status)
                    }
                } catch (error) {
                    setErrors(['An unexpected error happened. Please try again.'])
                    return;
                }
                context.login({name: username, id: newUserID})
                router.replace('/(stack)/home')
            } else if (!unique) {
                setErrors([
                    "Username " + username + " is already taken."
                ]);
            } else {
                setErrors([
                    "Failed to connect. Please try again later"
                ])
            }
        } catch (error) {
            console.error("Username check failed:", error);

            setErrors([
                "Unable to check username availability. Please try again."
            ]);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <View style={styles.container}>
            <BoldText style={styles.title}>Sign Up</BoldText>

            <AppText style={styles.label}>Username</AppText>
            <TextBox
                onChange={setUsername}
                isValid={usernameIsValid}
            />

            <AppText style={styles.label}>Password</AppText>
            <TextBox
                onChange={setPassword}
                isValid={passwordIsValid}
            />

            <AppText style={styles.label}>Confirm Username</AppText>
            <TextBox
                onChange={setUsernameConfirm}
                isValid={confirmUsernameIsValid}
            />

            <AppText style={styles.label}>Confirm Password</AppText>
            <TextBox
                onChange={setPasswordConfirm}
                isValid={confirmPasswordIsValid}
            />

            <ScrollView style={styles.errorView}>
                {errors.map((element, index) => (
                    <Text key={index} style={styles.errorText}>
                        {element}
                    </Text>
                ))}
            </ScrollView>

            <View style={styles.submit}>
                <Button
                    onClick={onSubmit}
                    text={submitting ? "Checking..." : "Submit"}
                    color={colors.light2}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        backgroundColor: colors.primary,
        flex: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 10,
    },
    label: {
        fontSize: 20,
        marginTop: 10,
    },
    submit: {
        marginVertical: 10
    },
    errorView: {
        minHeight: 100,
        marginHorizontal: 50,
        marginVertical: 20,
    },
    errorText: {
        color: "#990000",
        fontSize: 16,
    },
});
