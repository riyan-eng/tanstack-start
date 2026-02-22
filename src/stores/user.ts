import { create } from "zustand"

interface UserData {
    id: string,
    role_code: string,
    fullname: string,
    email: string,
    access?: string[],
    job_position_name?: string,
    phone?: string,
    telephone?: string,
    birth_date?: string,
    place_of_birth?: string,
    gender_name?: string,
    marital_status_name?: string,
    blood_type_name?: string,
    religion_name?: string,
    is_agent: boolean
}

interface UserStore {
    user: UserData | null;
    setUser: (user: UserData | null) => void;
    clearUser: () => void;
}

const useUser = create<UserStore>((set) => ({
    user: null,
    setUser: (userData) => set({ user: userData }),
    clearUser: () => set({ user: null })
}))

export default useUser