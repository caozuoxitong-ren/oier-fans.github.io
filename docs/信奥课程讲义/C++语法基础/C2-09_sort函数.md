# sort 函数

`sort` 的区间写法、比较规则、常见用法与复杂度

> **学习目标**：掌握 `sort` 的左闭右开区间写法，能对数组、`vector`、`string` 排序；掌握默认升序与 `greater` 降序，理解严格弱序的要求；能用自定义 `cmp` 函数和 lambda 表达式写出排序规则；掌握排序后逆序、去重、二分的常用配合写法；知道 `sort` 的复杂度、稳定性与适用容器。

---

## 一、基本用法

### 1.1 头文件与调用形式

`sort` 定义在 `<algorithm>` 头文件中，竞赛中常用 `<bits/stdc++.h>` 一次性包含。它有两种调用形式：

```cpp
sort(first, last);              // 按默认规则升序
sort(first, last, cmp);         // 按 cmp 给出的规则排序
```

`first` 和 `last` 是**迭代器**，在数组里就是指针，用来划定排序范围。第三个参数给出比较规则，省略时按升序排。

`sort` 要求迭代器是随机访问迭代器：数组、`vector`、`string`、`deque` 都可以，`list` 没有随机访问迭代器，不能用 `std::sort`，它有自己的成员函数 `list::sort`。

### 1.2 左闭右开区间

`sort(first, last)` 排序的是左闭右开区间 `[first, last)`，包含 `first` 指向的元素，不包含 `last` 指向的元素。区间长度是 `last - first`，`first == last` 表示空区间。

例如 `sort(a + 1, a + 7)` 中，`first = a + 1`、`last = a + 7`，参与排序的是 `a[1]` 到 `a[6]`：

```text
    a[1]  a[2]  a[3]  a[4]  a[5]  a[6]  a[7]
    ^                                   ^
   first                                last
```

若 n 个元素存在 `a[1]` 到 `a[n]`，写法是 `sort(a + 1, a + n + 1)`；若存在 `a[0]` 到 `a[n-1]`，写法是 `sort(a, a + n)`。两种写法的 `last` 都是"最后一个元素的后一个位置"。

### 1.3 数组、vector 与 string

数组用指针，`vector` 和 `string` 用 `begin()` / `end()`：

```cpp
int a[105];
vector<int> v;
string s;

sort(a + 1, a + n + 1);        // 数组下标 1 到 n
sort(a, a + n);                // 数组下标 0 到 n-1
sort(v.begin(), v.end());      // 整个 vector
sort(s.begin(), s.end());      // string 按字符排序
```

也可以只排一部分，比如 `sort(v.begin() + 2, v.begin() + 5)` 排 `v[2]` 到 `v[4]`。

`string` 的元素是字符，排序按字符的编码值比较；大写字母的编码值小于小写字母，数字小于大写字母。

### 1.4 升序与降序示例

读入 n 个整数，默认按升序排序后输出：

```cpp
#include<bits/stdc++.h>
using namespace std;

int a[105];

int main(){
    int n;
    cin >> n;
    for(int i = 1; i <= n; i++) cin >> a[i];
    sort(a + 1, a + n + 1);    // 默认升序
    for(int i = 1; i <= n; i++) cout << a[i] << " ";
    return 0;
}
```

同一组数按降序输出，在第三个参数传入 `greater<int>()`：

```cpp
#include<bits/stdc++.h>
using namespace std;

int a[105];

int main(){
    int n;
    cin >> n;
    for(int i = 1; i <= n; i++) cin >> a[i];
    sort(a + 1, a + n + 1, greater<int>());    // 降序
    for(int i = 1; i <= n; i++) cout << a[i] << " ";
    return 0;
}
```

输入 `5` 和 `3 1 4 1 5` 时，升序输出 `1 1 3 4 5`，降序输出 `5 4 3 1 1`。

---

## 二、比较规则

### 2.1 默认升序与 greater

两个参数时，`sort` 按 `<` 比较元素，得到升序序列，等价于传入 `less<int>()`；传入 `greater<int>()` 时按 `>` 比较，得到降序序列：

```cpp
sort(a + 1, a + n + 1);                    // 升序，等价于 less<int>()
sort(a + 1, a + n + 1, greater<int>());    // 降序
```

`greater` 定义在 `<functional>` 中，`<bits/stdc++.h>` 已包含。写成 `greater<int>()` 时带一对括号，给出的是一个函数对象，作为 `sort` 的第三个参数。

### 2.2 自定义比较函数 cmp

比较规则可以自己写成函数。`cmp` 接受两个元素，返回 `bool`：

```cpp
bool cmp(int x, int y){
    return x > y;              // x 排在 y 前面时返回 true
}

sort(a + 1, a + n + 1, cmp);  // 降序
```

`cmp(x, y)` 返回 `true` 表示 `x` 应该排在 `y` 前面。要按绝对值降序、按个位数排序等，只要把这个判断写进 `cmp`：

```cpp
bool cmp(int x, int y){
    return abs(x) > abs(y);
}
```

`cmp` 必须满足**严格弱序**：两个元素相等时，两个方向的比较都要返回 `false`；不允许 `cmp(x, y)` 与 `cmp(y, x)` 同时为 `true`；比较关系要能传递。因此降序写 `x > y`，不能写 `x >= y`：

```cpp
bool cmp(int x, int y){
    return x >= y;             // 错误：x == y 时两个方向都返回 true
}
```

不满足严格弱序时，`sort` 的结果是未定义的。

## 三、排序后的常用操作

### 3.1 逆序输出

排序后用 `reverse` 翻转整个区间，或者按下标倒着遍历：

```cpp
sort(a + 1, a + n + 1);
reverse(a + 1, a + n + 1);    // 升序变降序

for(int i = n; i >= 1; i--) cout << a[i] << " ";
```

`reverse` 同样使用左闭右开区间。已有降序规则时直接按降序排即可，不必先升序再翻转。

### 3.2 去重

`unique` 把相邻的重复元素移到区间末尾，返回新的末尾位置。它只能去掉相邻的重复，所以要先排序，让相同的值挨在一起：

```cpp
sort(a + 1, a + n + 1);
int m = unique(a + 1, a + n + 1) - (a + 1);   // 不同元素的个数
for(int i = 1; i <= m; i++) cout << a[i] << " ";
```

对 `vector`，配合 `erase` 删掉末尾多余的部分：

```cpp
sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());
```

排序加去重是离散化的常用写法：得到不重复且有序的值之后，再用二分确定每个值对应的编号。

---

## 四、复杂度与注意事项

### 4.1 复杂度与稳定性

标准规定 `sort` 的比较次数为 `O(n log n)`，不规定具体算法；常见实现是内省排序，以快速排序为主，递归过深时转堆排序，小区间用插入排序。`n` 取 `10^5` 到 `10^6` 量级都在可用范围内。

`sort` **不保证稳定性**：值相等的元素，排序后的相对顺序可能与排序前不同。需要保持相等元素原有顺序时用 `stable_sort`，调用形式与 `sort` 相同：

```cpp
stable_sort(a + 1, a + n + 1, cmp);
```

### 4.2 常见错误

- **区间写错**：`sort(a + 1, a + n + 1)` 漏掉 `+ 1` 会少排最后一个元素；把 `last` 写成最后一个元素的位置，同样少排一个；下标超出数组实际范围会访问非法内存。
- **cmp 破坏严格弱序**：写成 `x >= y` 时，相等元素两个方向都返回 `true`，结果未定义。
- **对不支持的容器使用**：`list` 没有随机访问迭代器，用 `list::sort` 成员函数；`set`、`map` 内部有序，不需要也不支持 `std::sort`。
- **去重前没有排序**：`unique` 只处理相邻重复，未排序时相同的元素可能分散在各处，去重不完整。
- **忽略稳定性**：需要保持相等元素原有顺序却用了 `sort`，应改用 `stable_sort`。

---

## 五、总结

- `sort` 定义在 `<algorithm>`，按左闭右开区间 `[first, last)` 排序；数组用 `sort(a + 1, a + n + 1)` 或 `sort(a, a + n)`，`vector`、`string` 用 `begin()` / `end()`；
- 两个参数时按 `<` 升序，第三个参数可传 `greater<int>()`、自定义 `cmp` 函数或 lambda 表达式；`cmp(x, y)` 返回 `true` 表示 `x` 排在 `y` 前；
- `cmp` 必须满足严格弱序，相等时两个方向都返回 `false`，不能用 `>=`；lambda 表达式与 `cmp` 函数遵循相同规则；
- 排序后可用 `reverse` 逆序、`unique` 配合 `erase` 去重、`lower_bound` / `upper_bound` 二分查找；`unique` 只去相邻重复，必须先排序；
- `sort` 比较次数 `O(n log n)`，不保证稳定性，需要保持相等元素顺序用 `stable_sort`；`list` 用成员函数 `list::sort`，`set`、`map` 不适用 `std::sort`。
