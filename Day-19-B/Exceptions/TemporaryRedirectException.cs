namespace HttpResponseHandler.Exceptions;
public class TemporaryRedirectException : RedirectionException
{
    public TemporaryRedirectException(string url, string redirectUrl) : base(307, "Temporary Redirect", url, redirectUrl, "Temporary redirect; keep the same method.") { }
}
