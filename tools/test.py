import urllib.request
try:
    req = urllib.request.Request('https://www.hymnal.net/en/hymn/h/322')
    req.add_header('User-Agent', 'Mozilla/5.0')
    html = urllib.request.urlopen(req).read().decode('utf-8')
    print("Success")
except Exception as e:
    print(e)
