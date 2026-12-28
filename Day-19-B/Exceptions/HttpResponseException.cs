namespace HttpResponseHandler.Exceptions;
public class HttpResponseException : Exception
{
    public int StatusCode { get; }
    public string StatusName { get; }
    public string RequestUrl { get; }
    public DateTime Timestamp { get; } = DateTime.Now;
    public HttpResponseException(int code, string name, string url, string message) : base(message)
        => (StatusCode, StatusName, RequestUrl) = (code, name, url);
}
