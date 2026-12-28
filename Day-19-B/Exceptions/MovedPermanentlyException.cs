namespace HttpResponseHandler.Exceptions;
public class MovedPermanentlyException : RedirectionException
{
    public MovedPermanentlyException(string url, string redirectUrl) : base(301, "Moved Permanently", url, redirectUrl, "The requested resource has moved permanently.") { }
}
