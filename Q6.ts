function getEventInfo<T>(info:T):T{
return info
}
console.log(getEventInfo<String>("RAM"));
console.log(getEventInfo<String>("Mumbai"));