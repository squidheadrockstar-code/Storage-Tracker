import Button from "@/components/button";
import TextBox from "@/components/textbox";
import { authenticateUser, getUser } from "@/util/database";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { AuthContext } from "@/util/context"
import { AppText } from "@/components/text";
import colors from "@/util/colors";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState<string[]>([]);
    const [submitting, setSubmitting] = useState(false);

    const context = useContext(AuthContext)

    // Check all fields and return errors
    function check() {
        const currentErrors: string[] = [];

        if (!username) {
            currentErrors.push("Username is required.");
        }

        if (!password) {
            currentErrors.push("Password is required.");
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
            const authenticate = await authenticateUser(username, password);
            if (authenticate) {
                if (context) {
                    const user = await getUser(username, password)
                    context.login(user)
                    router.replace('/home')
                } else {
                    console.log('failed')
                }
            } else {
                setErrors([
                    "Invalid username/password combo"
                ]);
            }
        } catch (error) {
            console.error("Username check failed:", error);

            setErrors([
                "Unable to authenticate user. Please try again later."
            ]);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <View style={styles.container}>
            <AppText style={styles.title}>Log In</AppText>

            <AppText style={styles.label}>Username</AppText>
            <TextBox
                onChange={setUsername}
            />

            <AppText style={styles.label}>Password</AppText>
            <TextBox
                onChange={setPassword}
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
        marginVertical: 120
    },
    errorView: {
        height: 320,
        marginHorizontal: 50,
        marginVertical: 20,
    },
    errorText: {
        color: "#990000",
        fontSize: 14,
    },
});
