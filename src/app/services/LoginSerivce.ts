import { Injectable } from "@angular/core";
import User from "../models/User";
import { environment } from "../../environments/environment.development";
import axios from "axios";

@Injectable()
export default class LoginService {

    async login(user:User): Promise<string> {
        let request = 'Auth/Login';
        let url = environment.url + request;
        const response = await axios.post(url, user);
        return response.data.response;
    }


}