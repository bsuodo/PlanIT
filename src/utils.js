import * as fs from 'fs';
import * as rl from 'readline/promises';
import * as pc from 'process';

const input = rl.createInterface({input: pc.stdin, output: pc.stdout});

function FileExist(file)
{
    const array = fs.readdirSync('./');

    let result = false;

    function CurDirSearch(p_path)
    {
        array.forEach(function (p_file, index, ar)
        {{
            const cur_path = p_path + "/" + ar[index];

            if (result)
                return;

            if (fs.statSync(cur_path).isDirectory())
            {
                CurDirSearch(cur_path);
                return;
            }

            if (ar[index] == file)
            {
                result = true;
                return;
            }
        }})

        return false;
    }

    return CurDirSearch();
}

export class CLI
{
    Type = undefined;
    Name = undefined;

    constructor()
    {
        // change it when its compiled
        this.Type = process.argv[2];
        this.Name = process.argv[3];
    }

    async new()
    {
        // project start
        if (this.Name == undefined)
        {
            if (!FileExist("PlanIT"))
                fs.mkdirSync("PlanIT");
            else
            {
                let anwser = await input.question("Are you sure you want to delete everything, and start over? (y/n) ");
                if (anwser == 'y')
                {
                    fs.rmSync("PlanIT", { force: true, recursive: true });
                    fs.mkdirSync("PlanIT");
                }
            }
        } else
        {
            if (!FileExist(`PlanIT/${this.Name}`))
                fs.mkdirSync(`PlanIT/${this.Name}`);
            else
            {
                let anwser = await input.question(`Are you sure you want to delete everything in ${this.Name}? (y/n) `);
                if (anwser == 'y')
                {
                    fs.rmSync(`PlanIT/${this.Name}`, { force: true, recursive: true });
                    fs.mkdirSync(`PlanIT/${this.Name}`);
                }
            }
        }
    }

    functions = {
        new: this.new.bind(this),
    };

    async run()
    {
        await this.functions[this.Type]();

        input.close();
    }
}