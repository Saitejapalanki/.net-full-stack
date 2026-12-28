namespace HttpResponseHandler.Exceptions;
public class ServerErrorException : HttpResponseException
{
    public ServerErrorException(int code, string name, string url, string message) : base(code, name, url, message) { }
}
