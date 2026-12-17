using System.Text.Json.Serialization;

namespace IssTracker.Models;

public class IssLocationResponse
{
    [JsonPropertyName("message")]
    public string Message {get;set;} = "";

    [JsonPropertyName("timestamp")]
    public double TimeStamp{get;set;}

    [JsonPropertyName("iss_position")]
    public LatLong IssPosition{get;set;} = new();
}

public class LatLong
{
    [JsonPropertyName("latitude")]
    public double Latitude{get;set;}

    [JsonPropertyName("longitude")]
    public double Longitude{get;set;}
}