interface User{
    id: number;
    username: string;
    email: string;
    password: string;
    age: number;
    gender?: string;
}

export default User;