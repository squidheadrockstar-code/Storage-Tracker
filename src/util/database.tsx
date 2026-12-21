import axios from "axios"

const BASE_URL = 'https://g9eee1b8351bf63-lscvadxmo8ezjjrz.adb.us-phoenix-1.oraclecloudapps.com/ords/dev_user'
const PATH = '/app/'

// GET: there's a lot of these
export async function checkUniqueUsername(username: string) {
    const result = await axios.get(BASE_URL + PATH + 'check-unique-username/' + username)
    return result.data.name_taken == 0
}

export async function authenticateUser(username: string, password: string) {
    try {
        const result = await axios.get(BASE_URL + PATH + 'authenticate/' + username + '/' + password)
        return result.data.valid
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 404) {
                return false
            }
        }
        console.log(error)
    }
}

export async function boxExists(id: string) {
    const result = await axios.get(BASE_URL + PATH + 'box-exists/' + id);
    return !!result.data.box_exists // box_exists is actually the number of boxes (0 or 1) with the certain id, so i exploited the fact that 1 is true and 0 is false to make it return a boolean
}

export async function getItemsFromBox(id: string) {
    const result = await axios.get(BASE_URL + PATH + 'get-items-from-box/' + id)
    return result.data.items
}

export async function getUser(name: string, pass: string) {
    const result = await axios.get(BASE_URL + PATH + 'get-user/' + name + '/' + pass)
    return {id: result.data.user_id, name: result.data.user_name}
}

export async function getBoxesFromUser(id: number) {
    const result = await axios.get(BASE_URL + PATH + 'get-boxes-from-user/' + id)
    return result.data.items
}

export async function getAllUserItems(id: number) {
    try {
        const result = await axios.get(BASE_URL + PATH + 'get-all-user-items/' + id)
        return result.data.items
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            console.error('ORDS Error Payload:', JSON.stringify(error.response.data, null, 2));
          } else {
            console.error('Network/Request Error:', error);
          }
    }
}

export async function getBoxName(id: string) {
    const result = await axios.get(BASE_URL + PATH + 'get-box-name/' + id)
    return result.data.box_name
}

// POST: new user, box, and item
export async function newUser(id: number, name: string, pass: string) {
    const result = await axios.post(BASE_URL + PATH + 'new-user/' + id + '/' + name.trim() + '/' + pass)
    return result.status;
}

export async function newBox(boxid: string, name: string, userID: number) {
    const result = await axios.post(BASE_URL + PATH + 'new-box/' + boxid + '/' + userID + '/' + encodeURIComponent(name.trim()))
    return result.status;
}

export async function newItem(boxid: string, name: string) {
    const result = await axios.post(BASE_URL + PATH + 'new-item/' + encodeURIComponent(name.trim()) + '/' + boxid)
    return result.status
}

// DELETE: you can only delete items. I'm not cool enough to be able to delete boxes yet
export async function deleteItem(id: number) {
    const result = await axios.delete(BASE_URL + PATH + 'delete-item/' + id)
    return result
}