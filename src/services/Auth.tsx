
 
export function get_token():string|null {
    const token = localStorage.getItem('token')
    return token
}

export function set_token(token:string) {    
    localStorage.setItem('token', `Token ${token}`)
}


export function logout() {
    localStorage.removeItem('token')
}

