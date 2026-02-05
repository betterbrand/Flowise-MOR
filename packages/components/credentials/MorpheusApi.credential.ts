import { INodeCredential, INodeParams } from '../src/Interface'

class MorpheusApi implements INodeCredential {
    label: string
    name: string
    version: number
    inputs: INodeParams[]

    constructor() {
        this.label = 'Morpheus API'
        this.name = 'morpheusApi'
        this.version = 1.0
        this.inputs = [
            {
                label: 'Morpheus API Key',
                name: 'morpheusApiKey',
                type: 'password'
            }
        ]
    }
}

module.exports = { credClass: MorpheusApi }
