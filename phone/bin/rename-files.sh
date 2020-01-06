for f in *.story.js; do 
    mv -- "$f" "${f%.story.js}.story.tsx"
done