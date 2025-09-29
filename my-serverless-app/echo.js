// echo.js
module.exports.echo = async (event) => {
  const body = JSON.parse(event.body || '{}');
  return {
    statusCode: 200,
    body: JSON.stringify({ received: body }),
  };
};
