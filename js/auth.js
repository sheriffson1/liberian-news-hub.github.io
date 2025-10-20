(async () => {
  const auth0 = await createAuth0Client({
    domain:   'YOUR_AUTH0_DOMAIN',
    client_id:'YOUR_AUTH0_CLIENT_ID',
    cacheLocation: 'localstorage',
    useRefreshTokens: true,
    redirect_uri: window.location.origin
  });

  if (location.search.includes('code=')) {
    await auth0.handleRedirectCallback();
    history.replaceState({}, document.title, '/');
  }

  const loginBtn  = document.getElementById('btn-login');
  const logoutBtn = document.getElementById('btn-logout');

  async function updateUI() {
    const isAuth = await auth0.isAuthenticated();
    loginBtn.hidden  = isAuth;
    logoutBtn.hidden = !isAuth;
  }

  loginBtn.addEventListener('click', () =>
    auth0.loginWithRedirect()
  );

  logoutBtn.addEventListener('click', () =>
    auth0.logout({ returnTo: window.location.origin })
  );

  updateUI();
})();