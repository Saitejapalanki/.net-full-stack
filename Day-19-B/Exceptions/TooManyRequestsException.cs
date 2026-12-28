namespace HttpResponseHandler.Exceptions;
public class TooManyRequestsException : ClientErrorException
{
    public TooManyRequestsException(string url) : base(429, "Too Many Requests", url, "Request limit exceeded.") { }
}
