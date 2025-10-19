import { supabase } from "../SupabaseClient";

const signUpUser = async (name: string, email: string, password: string) => {
    try {
        const {error,data} = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    User_name: name
                }
            }
        })

        if(error) {
            console.log("Signing up error:", error.message);
            return { error: error.message };
        }
    } catch (err) {
        console.log("Unexpected Error:" ,err);
        return { error: "Something went wrong" };
    }
}

export default signUpUser;
