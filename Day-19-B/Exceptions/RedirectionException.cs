namespace HttpResponseHandler.Exceptions;
public class RedirectionException : HttpResponseException
{
    public string RedirectUrl { get; }
    public RedirectionException(int code, string name, string url, string redirectUrl, string message)
        : base(code, name, url, message) => RedirectUrl = redirectUrl;
}
