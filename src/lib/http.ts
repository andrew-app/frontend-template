import ky, { type Options } from "ky"

let http = ky.create()

const setConfig = (config: Options) => {
    http = http.extend(config)
}

export { http, setConfig }