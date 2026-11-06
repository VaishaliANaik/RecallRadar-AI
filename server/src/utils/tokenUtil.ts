
export const cookie_parameter = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 60 * 60 * 1000,
};

export function generateToken(res:any,token:string){
    res.cookie("token", token, cookie_parameter);
}

export function getToken(req:any){
    return req.cookies.token;
}

export function clearToken(res:any){
    res.clearCookie("token",{
        ...cookie_parameter,
        maxAge:undefined
    });
}