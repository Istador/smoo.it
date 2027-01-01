export interface IHost {
  host?  : string
  ip?    : string
  port?  : number
}

export interface ISettings {
  Server?        : { MaxPlayers?   : number }
  Scenario?      : { MergeEnabled? : boolean }
  Shines?        : { Enabled?      : boolean, ClearOnNewSaves? : boolean }
  PersistShines? : { Enabled?      : boolean }
}

export interface IVersion {
  html     : string
  details? : string
}

export interface IServer {
  name      : string
  link?     : string
  server    : IHost
  version?  : IVersion | string
  location? : { flag?: string, name: string }
  settings? : ISettings
}
