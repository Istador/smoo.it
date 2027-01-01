import { Vue, Component } from 'vue-property-decorator'

import CountryFlag from 'vue-country-flag'

import { IHost, IServer } from '@/types'

import { servers } from '@/store/servers'

@Component({
  components: {
    CountryFlag,
  },
})
export default class Servers extends Vue {
  defaultPort = 1027
  servers = servers
  fields = [
    {
      key             : 'server',
      tdClass         : 'td-server',
      thClass         : 'th-server',
      sortable        : true,
      sortByFormatted : true,
      sortDirection   : 'asc',
      formatter       : (_v: null, _k: string, i: IServer) => (
        (i.server.host || i.server.ip || '')
        + ';'
        + (i.name || '')
        + ';'
        + (i.server.port || this.defaultPort)
      ),
    },
    {
      key           : 'location',
      tdClass       : 'td-location',
      thClass       : 'th-location',
      sortable      : true,
      sortDirection : 'asc',
    },
    {
      key           : 'version',
      tdClass       : 'td-version',
      thClass       : 'th-version',
      sortable      : true,
      sortDirection : 'desc',
    },
  ]

  getIPv4 ({ ip }: IHost) {
    return (ip ? 'IPv4: <code>' + (ip) + '</code>' : '')
  }
}
